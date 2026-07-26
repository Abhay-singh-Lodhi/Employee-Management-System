package services;

import models.Employee;
import play.mvc.Http;

import java.util.List;

public interface EmployeeService {
  void addEmployee(Http.Request request) throws Exception;

  void deleteEmployee(Long id) throws Exception;

  void updateEmployee(Long id, Http.Request request) throws Exception;

  Employee getEmployeeById(Long id) throws Exception;

  List<Employee> getEmployees(String keyword, String department);

  List<Employee> getEmployees(String keyword, String department, int page, int pageSize);

  Employee getEmployeeByEmail(String email);
}
