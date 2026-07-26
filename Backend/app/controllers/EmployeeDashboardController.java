package controllers;

import com.fasterxml.jackson.databind.JsonNode;
import dto.EmployeeDetailsDTO;
import lombok.extern.slf4j.Slf4j;
import models.Employee;
import models.LeaveRequest;
import play.libs.Json;
import play.mvc.Controller;
import play.mvc.Http;
import play.mvc.Result;
import services.impl.EmployeeServiceImpl;
import services.impl.LeaveServiceImpl;
import utils.ResponseUtil;

import javax.inject.Inject;
import java.util.Comparator;
import java.util.stream.Collectors;

@Slf4j
public class EmployeeDashboardController extends Controller {

  private final EmployeeServiceImpl EmployeeService;
  private final LeaveServiceImpl LeaveService;

  @Inject
  public EmployeeDashboardController(
      EmployeeServiceImpl EmployeeService, LeaveServiceImpl LeaveService) {
    this.EmployeeService = EmployeeService;
    this.LeaveService = LeaveService;
  }

  public Result dashboardApi(Http.Request request) {
    log.info("[EmployeeDashboardController:dashboardApi] Fetching employee self-dashboard data");

    try {
      String email = request.session().getOptional("EmployeeEmail").orElse(null);

      if (email == null) {
        log.warn("[EmployeeDashboardController:dashboardApi] Request rejected: session missing EmployeeEmail");
      }

      Employee employee = EmployeeService.getEmployeeByEmail(email);

      if (employee == null) {
        log.warn("[EmployeeDashboardController:dashboardApi] Employee not found for email: {}", email);
        return notFound("Employee not found");
      }
      EmployeeDetailsDTO dto = new EmployeeDetailsDTO();

      dto.employee = employee;

      dto.leaveRequests =
          employee.getLeaveRequests().stream()
              .sorted(Comparator.comparing(LeaveRequest::getAppliedOn).reversed())
              .collect(Collectors.toList());

      log.info("[EmployeeDashboardController:dashboardApi] Employee dashboard data retrieved for email: {}", email);
      return ok(Json.toJson(dto));

    } catch (Exception e) {
      log.error("[EmployeeDashboardController:dashboardApi] Failed to load employee dashboard: {}", e.getMessage(), e);
      return internalServerError(ResponseUtil.error(e.getMessage()));
    }
  }

  public Result applyLeaveApi(Http.Request request) {
    log.info("[EmployeeDashboardController:applyLeaveApi] Received request to apply for leave");

    try {
      JsonNode json = request.body().asJson();
      LeaveService.applyLeave(json, request);

      log.info("[EmployeeDashboardController:applyLeaveApi] Leave applied successfully");
      return ok("leave created");

    } catch (Exception e) {
      log.error("[EmployeeDashboardController:applyLeaveApi] Failed to apply for leave: {}", e.getMessage(), e);
      return internalServerError(ResponseUtil.error(e.getMessage()));
    }
  }
}
