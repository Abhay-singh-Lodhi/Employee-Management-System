package controllers;

import annotations.RateLimit;
import annotations.RequireRole;
import com.fasterxml.jackson.databind.JsonNode;
import lombok.extern.slf4j.Slf4j;
import models.Employee;
import models.Role;
import play.libs.Json;
import play.mvc.*;
import services.impl.AuthServiceImpl;
import services.impl.EmployeeServiceImpl;
import utils.JwtUtil;
import utils.ResponseUtil;

import javax.inject.Inject;

@Slf4j
public class AuthController extends Controller {

  private final AuthServiceImpl authService;
  private final EmployeeServiceImpl employeeService;

  @Inject
  public AuthController(AuthServiceImpl authService, EmployeeServiceImpl employeeService) {
    this.authService = authService;
    this.employeeService = employeeService;
  }

  @RequireRole("EMPLOYEE")
  public Result editPassApi(Http.Request request) {
    log.info("[AuthController:editPassApi] Received request to edit password");
    try {
      JsonNode json = request.body().asJson();

      if (json == null) {
        log.warn("[AuthController:editPassApi] Request body contains invalid or null JSON");
        return badRequest(ResponseUtil.error("Invalid JSON"));
      }

      String email = null;
      String authHeader = request.header("Authorization").orElse(null);
      if (authHeader != null && authHeader.startsWith("Bearer ")) {
        JsonNode payload = JwtUtil.verifyAndDecodeToken(authHeader.substring(7).trim());
        if (payload != null && payload.has("email")) {
          email = payload.get("email").asText();
        }
      }
      if (email == null) {
        email = request.session().getOptional("EmployeeEmail").orElse(null);
      }

      if (email == null) {
        log.warn("[AuthController:editPassApi] No EmployeeEmail found in token or session");
        throw new Exception("User not logged in");
      }
      String original_password = json.get("currentPassword") != null ? json.get("currentPassword").asText() : "";
      String new_password = json.get("newPassword") != null ? json.get("newPassword").asText() : "";

      if (original_password.isEmpty() || new_password.isEmpty()) {
        return badRequest(ResponseUtil.error("currentPassword and newPassword are required"));
      }

      boolean success = authService.EditPassword(email, original_password, new_password);

      if (!success) {
        log.warn("[AuthController:editPassApi] Password change failed for email: {}", email);
        return badRequest(ResponseUtil.error("Error in changing Password"));
      }

      log.info("[AuthController:editPassApi] Password successfully changed for email: {}", email);
      return ok(ResponseUtil.success("Password Changed successful"));

    } catch (Exception e) {
      log.error("[AuthController:editPassApi] Exception during password edit: {}", e.getMessage(), e);
      return internalServerError(ResponseUtil.error(e.getMessage()));
    }
  }

  // Login Logic                        // 7 sec
  @RateLimit(capacity = 5, refillRate = .1428)
  public Result login(Http.Request request) {
    log.info("[AuthController:login] Processing login request");
    JsonNode json = request.body().asJson();

    if (json == null || json.get("email") == null || json.get("password") == null) {
      log.warn("[AuthController:login] Request body is missing email or password");
      return badRequest(ResponseUtil.error("Email and password are required"));
    }

    String email = json.get("email").asText();
    String password = json.get("password").asText();

    try {
      log.debug("[AuthController:login] Attempting authentication for email: {}", email);
      boolean success = authService.loginUser(email, password);

      if (!success) {
        log.warn("[AuthController:login] Authentication failed for email: {}", email);
        return unauthorized(ResponseUtil.error("Invalid credentials"));
      }

      Role role = employeeService.getEmployeeRole(email);
      String token = JwtUtil.generateToken(email, role.name());

      log.info("[AuthController:login] Login successful for email: {} with role: {}", email, role);
      return ok(Json.newObject()
              .put("success", true)
              .put("token", token)
              .put("role", role.name())
              .put("email", email))
          .addingToSession(request, "EmployeeEmail", email)
          .addingToSession(request, "role", role.name());
    } catch (Exception e) {
      log.error("[AuthController:login] Error during login for email {}: {}", email, e.getMessage(), e);
      return internalServerError(ResponseUtil.error(e.getMessage()));
    }
  }

  // Logout
  public Result logoutApi(Http.Request request) {
    String email = request.session().getOptional("EmployeeEmail").orElse("unknown");
    log.info("[AuthController:logoutApi] Logging out user: {}", email);
    return ok(Json.newObject().put("success", true))
        .removingFromSession(request, "EmployeeEmail")
        .removingFromSession(request, "role");
  }

  public Result checkEmail(Http.Request request) {
    log.debug("[AuthController:checkEmail] Checking email existence");
    Employee employee = Json.fromJson(request.body().asJson(), Employee.class);

    Employee existing = Employee.find.query().where().eq("email", employee.getEmail()).findOne();

    boolean exists = existing != null;
    log.debug("[AuthController:checkEmail] Email check for {}: exists={}", employee.getEmail(), exists);

    return ok(Json.newObject().put("exists", exists));
  }
}
