package controllers;

import annotations.RequireRole;
import dto.EmployeeDetailsDTO;
import lombok.extern.slf4j.Slf4j;
import models.Employee;
import models.LeaveRequest;
import play.libs.Json;
import play.mvc.*;
import services.impl.EmployeeServiceImpl;
import utils.ResponseUtil;

import javax.inject.Inject;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@Slf4j
public class EmployeeController extends Controller {

  private final EmployeeServiceImpl employeeService;

  @Inject
  public EmployeeController(EmployeeServiceImpl employeeService) {
    this.employeeService = employeeService;
  }

  // Add Employee
  public Result addEmployeeApi(Http.Request request) {
    log.info("[EmployeeController:addEmployeeApi] Received request to add a new employee");
    try {
      employeeService.addEmployee(request);
      log.info("[EmployeeController:addEmployeeApi] Employee added successfully");
      return ok(ResponseUtil.success("Employee added Successfully"));

    } catch (Exception e) {
      log.error("[EmployeeController:addEmployeeApi] Failed to add employee: {}", e.getMessage(), e);
      return internalServerError(ResponseUtil.error(e.getMessage()));
    }
  }

  // Delete Employee
  @RequireRole("ADMIN")
  public Result deleteEmployeeApi(Long id, Http.Request request) {
    log.info("[EmployeeController:deleteEmployeeApi] Request to delete employee with ID: {}", id);
    try {
      employeeService.deleteEmployee(id);
      log.info("[EmployeeController:deleteEmployeeApi] Employee deleted successfully with ID: {}", id);
      return ok(ResponseUtil.success("Employee deleted Successfully"));

    } catch (Exception e) {
      log.error("[EmployeeController:deleteEmployeeApi] Failed to delete employee with ID {}: {}", id, e.getMessage(), e);
      return internalServerError(ResponseUtil.error(e.getMessage()));
    }
  }

  // List Employees page
  @RequireRole("ADMIN")
  public Result getEmployeesApi(Http.Request request) {
    String keyword = request.getQueryString("keyword");
    String department = request.getQueryString("department");
    int page = 1;
    int pageSize = 10;

    try {
      if (request.getQueryString("page") != null) {
        page = Math.max(1, Integer.parseInt(request.getQueryString("page")));
      }
      if (request.getQueryString("pageSize") != null) {
        pageSize = Math.max(1, Integer.parseInt(request.getQueryString("pageSize")));
      }
    } catch (NumberFormatException ignored) {}

    log.info("[EmployeeController:getEmployeesApi] Fetching employees list (keyword='{}', department='{}', page={}, pageSize={})", keyword, department, page, pageSize);

    try {
      List<Employee> employees = employeeService.getEmployees(keyword, department, page, pageSize);
      log.debug("[EmployeeController:getEmployeesApi] Found {} employees matching search criteria", employees.size());
      return ok(Json.toJson(employees));

    } catch (Exception e) {
      log.error("[EmployeeController:getEmployeesApi] Failed to fetch employees: {}", e.getMessage(), e);
      return internalServerError(ResponseUtil.error(e.getMessage()));
    }
  }

  // get employee
  @RequireRole("ADMIN")
  public Result getEmployeeApi(Long id, Http.Request request) {
    log.info("[EmployeeController:getEmployeeApi] Fetching employee with ID: {}", id);
    try {
      Employee employee = employeeService.getEmployeeById(id);

      if (employee == null) {
        log.warn("[EmployeeController:getEmployeeApi] Employee with ID {} not found", id);
        return notFound();
      }

      return ok(Json.toJson(employee));

    } catch (Exception e) {
      log.error("[EmployeeController:getEmployeeApi] Failed to fetch employee with ID {}: {}", id, e.getMessage(), e);
      return internalServerError(ResponseUtil.error(e.getMessage()));
    }
  }

  // Update Employee
  @RequireRole("ADMIN")
  public Result updateEmployeeApi(Long id, Http.Request request) {
    log.info("[EmployeeController:updateEmployeeApi] Received request to update employee with ID: {}", id);
    try {
      employeeService.updateEmployee(id, request);
      log.info("[EmployeeController:updateEmployeeApi] Employee updated successfully for ID: {}", id);
      return ok(ResponseUtil.success("Employee Updated Successfully"));

    } catch (Exception e) {
      log.error("[EmployeeController:updateEmployeeApi] Failed to update employee with ID {}: {}", id, e.getMessage(), e);
      return internalServerError(ResponseUtil.error(e.getMessage()));
    }
  }

  @RequireRole("ADMIN")
  public Result getEmployeeDetailsApi(Long id, Http.Request request) {
    log.info("[EmployeeController:getEmployeeDetailsApi] Fetching detailed info for employee ID: {}", id);
    try {
      Employee employee = employeeService.getEmployeeById(id);

      if (employee == null) {
        log.warn("[EmployeeController:getEmployeeDetailsApi] Employee details requested but ID {} not found", id);
        return notFound();
      }

      EmployeeDetailsDTO dto = new EmployeeDetailsDTO();
      dto.employee = employee;
      dto.leaveRequests =
          employee.getLeaveRequests().stream()
              .sorted(Comparator.comparing(LeaveRequest::getAppliedOn).reversed())
              .collect(Collectors.toList());

      return ok(Json.toJson(dto));

    } catch (Exception e) {
      log.error("[EmployeeController:getEmployeeDetailsApi] Failed to fetch employee details for ID {}: {}", id, e.getMessage(), e);
      return internalServerError(ResponseUtil.error(e.getMessage()));
    }
  }
}
