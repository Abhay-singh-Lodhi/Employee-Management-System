package controllers;

import annotations.RateLimit;
import annotations.RequireRole;
import com.fasterxml.jackson.databind.JsonNode;
import io.ebean.DB;
import lombok.extern.slf4j.Slf4j;
import models.Employee;
import models.Role;
import play.libs.Json;
import play.mvc.*;
import services.impl.AuthServiceImpl;
import services.impl.EmployeeServiceImpl;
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
    try {
      JsonNode json = request.body().asJson();

      if (json == null) {
        return badRequest(ResponseUtil.error("Invalid JSON"));
      }

      String email = request.session().getOptional("EmployeeEmail").orElse(null);
      if (email == null) {
        throw new Exception("User not logged in");
      }
      String original_password = json.get("currentPassword").asText();
      String new_password = json.get("newPassword").asText();
      boolean success = authService.EditPassword(email, original_password, new_password);

      if (!success) {
        return badRequest(ResponseUtil.error("Error in changing Password"));
      }

      return ok(ResponseUtil.success("Password Changed successful"));

    } catch (Exception e) {

      return internalServerError(ResponseUtil.error(e.getMessage()));
    }
  }

  // Login Logic                        // 7 sec
  @RateLimit(capacity = 5, refillRate = .1428)
  public Result login(Http.Request request) {

    JsonNode json = request.body().asJson();

    if (json == null) {
      return badRequest(ResponseUtil.error("Invalid JSON"));
    }

    String email = json.get("email").asText();
    String password = json.get("password").asText();

    try {

      boolean success = authService.loginUser(email, password);

      if (!success) {
        return unauthorized(ResponseUtil.error("Invalid credentials"));
      }

      Role role = employeeService.getEmployeeRole(email);
      return ok(Json.newObject().put("success", true).put("role", role.name()).put("email", email))
          .addingToSession(request, "EmployeeEmail", email)
          .addingToSession(request, "role", role.name());
    } catch (Exception e) {
      return internalServerError(ResponseUtil.error(e.getMessage()));
    }
  }

  // Logout
  public Result logoutApi(Http.Request request) {
    return ok(Json.newObject().put("success", true))
        .removingFromSession(request, "EmployeeEmail")
        .removingFromSession(request, "role");
  }

  public Result checkEmail(Http.Request request) {
    Employee employee = Json.fromJson(request.body().asJson(), Employee.class);

    Employee existing = Employee.find.query().where().eq("email", employee.getEmail()).findOne();

    boolean exists = existing != null;

    return ok(Json.newObject().put("exists", exists));
  }
}
