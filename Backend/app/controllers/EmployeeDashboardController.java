package controllers;

import models.Employee;
import models.LeaveRequest;
import play.mvc.Controller;
import play.mvc.Http;
import play.mvc.Result;
import services.impl.EmployeeServiceImpl;
import services.impl.LeaveServiceImpl;

import javax.inject.Inject;
import java.util.Comparator;
import java.util.stream.Collectors;

import play.libs.Json;
import com.fasterxml.jackson.databind.JsonNode;
import dto.EmployeeDetailsDTO;
import utils.ResponseUtil;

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

    try {

      String email = request.session().getOptional("EmployeeEmail").orElse(null);

      Employee employee = EmployeeService.getEmployeeByEmail(email);

      if (employee == null) {
        return notFound("Employee not found");
      }
      EmployeeDetailsDTO dto = new EmployeeDetailsDTO();

      dto.employee = employee;

      dto.leaveRequests =
          employee.getLeaveRequests().stream()
              .sorted(Comparator.comparing(LeaveRequest::getAppliedOn).reversed())
              .collect(Collectors.toList());

      return ok(Json.toJson(dto));

    } catch (Exception e) {

      return internalServerError(ResponseUtil.error(e.getMessage()));
    }
  }

  public Result applyLeaveApi(Http.Request request) {

    try {
      JsonNode json = request.body().asJson();
      LeaveService.applyLeave(json, request);

      return ok("leave created");

    } catch (Exception e) {

      e.printStackTrace();

      return internalServerError(ResponseUtil.error(e.getMessage()));
    }
  }
}
