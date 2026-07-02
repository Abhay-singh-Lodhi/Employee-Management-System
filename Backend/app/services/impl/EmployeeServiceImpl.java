package services.impl;

import annotations.RequireRole;
import com.fasterxml.jackson.databind.JsonNode;
import lombok.extern.slf4j.Slf4j;
import models.Employee;
import models.LeaveRequest;
import models.Role;
import org.mindrot.jbcrypt.BCrypt;
import play.mvc.Http;
import repositories.EmployeeRepository;
import repositories.LeaveRequestRepository;
import services.AuthService;
import services.EmployeeService;

import javax.inject.Inject;
import java.time.LocalDate;
import java.util.List;

@Slf4j
public class EmployeeServiceImpl implements EmployeeService {

  private final AuthService authService;
  private final EmployeeRepository employeeRepository;
  private final LeaveRequestRepository leaveRequestRepository;

  @Inject
  public EmployeeServiceImpl(
      EmployeeRepository employeeRepository,
      LeaveRequestRepository leaveRequestRepository,
      AuthService authService) {
    this.employeeRepository = employeeRepository;
    this.leaveRequestRepository = leaveRequestRepository;
    this.authService = authService;
  }

  @Override
  @RequireRole("ADMIN")
  public void addEmployee(Http.Request request) throws Exception {

    JsonNode json = request.body().asJson();
    Employee employee = new Employee();

    employee.setName(json.get("name").asText());

    employee.setEmail(json.get("email").asText());

    employee.setPhone(json.get("phone").asText());

    employee.setDepartment(json.get("department").asText());

    employee.setRole(Role.valueOf(json.get("role").asText()));

    employee.setSalary(json.get("salary").asDouble());

    employee.setStatus(json.get("status").asText());

    employee.setJoining_date(LocalDate.parse(json.get("joining_date").asText()));

    String password = authService.generatePassword(employee.getEmail());

    String hashedPassword = BCrypt.hashpw(password, BCrypt.gensalt());

    employee.setPassword(hashedPassword);

    employeeRepository.save(employee);
  }

  @Override
  @RequireRole("ADMIN")
  public void deleteEmployee(Long id) throws Exception {
    Employee employee = employeeRepository.findById(id);

    List<LeaveRequest> leaves = leaveRequestRepository.findByEmployeeId(id);

    for (LeaveRequest leave : leaves) {
      leaveRequestRepository.delete(leave);
    }

    assert employee != null;
    employeeRepository.delete(employee);
  }

  @Override
  @RequireRole("ADMIN")
  public void updateEmployee(Long id, Http.Request request) {
    JsonNode json = request.body().asJson();
    Employee employee = employeeRepository.findById(id);
    assert employee != null;
    employee.setName(json.get("name").asText());

    employee.setEmail(json.get("email").asText());

    employee.setPhone(json.get("phone").asText());

    employee.setDepartment(json.get("department").asText());

    employee.setRole(Role.valueOf(json.get("role").asText()));

    employee.setSalary(json.get("salary").asDouble());

    employee.setStatus(json.get("status").asText());

    employee.setJoining_date(java.time.LocalDate.parse(json.get("joining_date").asText()));

    employeeRepository.update(employee);
  }

  @Override
  public Employee getEmployeeById(Long id) throws Exception {

    return employeeRepository.findById(id);
  }

  @Override
  public List<Employee> getEmployees(String keyword, String department) {
    return employeeRepository.search(keyword, department);
  }

  public Role getEmployeeRole(String email) {
    Employee employee = employeeRepository.findByEmail(email);
    return employee.getRole();
  }

  @Override
  public Employee getEmployeeByEmail(String email) {
    return employeeRepository.findByEmail(email);
  }
}
