package controllers;

import annotations.RequireRole;
import models.LeaveRequest;
import play.libs.Json;
import models.Employee;
import play.mvc.*;
import services.impl.EmployeeServiceImpl;

import javax.inject.Inject;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

import dto.EmployeeDetailsDTO;
import utils.ResponseUtil;

public class EmployeeController extends Controller {

  private final EmployeeServiceImpl employeeService;

  @Inject
  public EmployeeController(EmployeeServiceImpl employeeService) {
    this.employeeService = employeeService;
  }

  // Add Employee

  public Result addEmployeeApi(Http.Request request) {

    try {

      employeeService.addEmployee(request);

      return ok(ResponseUtil.success("Employee added Successfully"));

    } catch (Exception e) {

      return internalServerError(ResponseUtil.error(e.getMessage()));
    }
  }

  // Delete Employee
  @RequireRole("ADMIN")
  public Result deleteEmployeeApi(Long id, Http.Request request) {

    try {

      employeeService.deleteEmployee(id);

      return ok(ResponseUtil.success("Employee deleted Successfully"));

    } catch (Exception e) {

      return internalServerError(ResponseUtil.error(e.getMessage()));
    }
  }

  // List Employees page
  @RequireRole("ADMIN")
  public Result getEmployeesApi(Http.Request request) {

    try {
      String keyword = request.getQueryString("keyword");
      String department = request.getQueryString("department");
      List<Employee> employees = employeeService.getEmployees(keyword, department);

      return ok(Json.toJson(employees));

    } catch (Exception e) {

      return internalServerError(ResponseUtil.error(e.getMessage()));
    }
  }

  // get employee
  @RequireRole("ADMIN")
  public Result getEmployeeApi(Long id, Http.Request request) {

    try {
      Employee employee = employeeService.getEmployeeById(id);

      if (employee == null) {
        return notFound();
      }

      return ok(Json.toJson(employee));

    } catch (Exception e) {

      return internalServerError(ResponseUtil.error(e.getMessage()));
    }
  }

  // Update Employee
  @RequireRole("ADMIN")
  public Result updateEmployeeApi(Long id, Http.Request request) {

    try {
      employeeService.updateEmployee(id, request);

      return ok(ResponseUtil.success("Employee Updated Successfully"));

    } catch (Exception e) {

      return internalServerError(ResponseUtil.error(e.getMessage()));
    }
  }

  @RequireRole("ADMIN")
  public Result getEmployeeDetailsApi(Long id, Http.Request request) {

    try {
      Employee employee = employeeService.getEmployeeById(id);

      if (employee == null) {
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

      return internalServerError(ResponseUtil.error(e.getMessage()));
    }
  }
}
