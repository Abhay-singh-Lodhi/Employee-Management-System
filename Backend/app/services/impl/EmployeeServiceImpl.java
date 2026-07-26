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
    if (json == null) {
      log.warn("[EmployeeServiceImpl:addEmployee] Cannot add employee: request body is null");
      throw new IllegalArgumentException("Request payload is empty");
    }

    if (json.get("name") == null || json.get("email") == null || json.get("phone") == null
        || json.get("department") == null || json.get("role") == null
        || json.get("salary") == null || json.get("joining_date") == null) {
      log.warn("[EmployeeServiceImpl:addEmployee] Missing required fields in employee creation payload");
      throw new IllegalArgumentException("Missing required employee fields (name, email, phone, department, role, salary, joining_date)");
    }

    String email = json.get("email").asText();
    log.info("[EmployeeServiceImpl:addEmployee] Creating new employee record for email: {}", email);

    io.ebean.Transaction transaction = io.ebean.DB.beginTransaction();
    try {
      Employee employee = new Employee();
      employee.setName(json.get("name").asText());
      employee.setEmail(email);
      employee.setPhone(json.get("phone").asText());
      employee.setDepartment(json.get("department").asText());
      employee.setRole(Role.valueOf(json.get("role").asText()));
      employee.setSalary(json.get("salary").asDouble());
      employee.setStatus(json.has("status") ? json.get("status").asText() : "ACTIVE");
      employee.setJoining_date(LocalDate.parse(json.get("joining_date").asText()));

      String password = authService.generatePassword(employee.getEmail());
      String hashedPassword = BCrypt.hashpw(password, BCrypt.gensalt());
      employee.setPassword(hashedPassword);

      employeeRepository.save(employee);
      transaction.commit();
      log.info("[EmployeeServiceImpl:addEmployee] Successfully saved new employee '{}' with ID: {}", email, employee.getId());
    } finally {
      transaction.end();
    }
  }


  @Override
  @RequireRole("ADMIN")
  public void deleteEmployee(Long id) throws Exception {
    log.info("[EmployeeServiceImpl:deleteEmployee] Soft deleting employee with ID: {}", id);

    Employee employee = employeeRepository.findById(id);
    if (employee == null) {
      log.warn("[EmployeeServiceImpl:deleteEmployee] Delete aborted: Employee with ID {} not found", id);
      throw new IllegalArgumentException("Employee not found");
    }

    io.ebean.Transaction transaction = io.ebean.DB.beginTransaction();
    try {
      employeeRepository.delete(employee);
      transaction.commit();
      log.info("[EmployeeServiceImpl:deleteEmployee] Successfully soft deleted employee ID: {}", id);
    } finally {
      transaction.end();
    }
  }

  @Override
  @RequireRole("ADMIN")
  public void updateEmployee(Long id, Http.Request request) throws Exception {
    log.info("[EmployeeServiceImpl:updateEmployee] Updating employee with ID: {}", id);

    JsonNode json = request.body().asJson();
    if (json == null) {
      throw new IllegalArgumentException("Request payload is empty");
    }

    Employee employee = employeeRepository.findById(id);
    if (employee == null) {
      log.warn("[EmployeeServiceImpl:updateEmployee] Update failed: Employee with ID {} does not exist", id);
      throw new IllegalArgumentException("Employee not found with ID: " + id);
    }

    io.ebean.Transaction transaction = io.ebean.DB.beginTransaction();
    try {
      if (json.get("name") != null) employee.setName(json.get("name").asText());
      if (json.get("email") != null) employee.setEmail(json.get("email").asText());
      if (json.get("phone") != null) employee.setPhone(json.get("phone").asText());
      if (json.get("department") != null) employee.setDepartment(json.get("department").asText());
      if (json.get("role") != null) employee.setRole(Role.valueOf(json.get("role").asText()));
      if (json.get("salary") != null) employee.setSalary(json.get("salary").asDouble());
      if (json.get("status") != null) employee.setStatus(json.get("status").asText());
      if (json.get("joining_date") != null) employee.setJoining_date(java.time.LocalDate.parse(json.get("joining_date").asText()));

      employeeRepository.update(employee);
      transaction.commit();
      log.info("[EmployeeServiceImpl:updateEmployee] Successfully updated employee with ID: {}", id);
    } finally {
      transaction.end();
    }
  }

  @Override
  public Employee getEmployeeById(Long id) throws Exception {
    log.debug("[EmployeeServiceImpl:getEmployeeById] Searching for employee by ID: {}", id);
    return employeeRepository.findById(id);
  }

  @Override
  public List<Employee> getEmployees(String keyword, String department) {
    return getEmployees(keyword, department, 1, Integer.MAX_VALUE);
  }

  @Override
  public List<Employee> getEmployees(String keyword, String department, int page, int pageSize) {
    log.debug("[EmployeeServiceImpl:getEmployees] Searching employees with keyword='{}', department='{}', page={}, pageSize={}", keyword, department, page, pageSize);
    return employeeRepository.search(keyword, department, page, pageSize);
  }

  public Role getEmployeeRole(String email) {
    log.debug("[EmployeeServiceImpl:getEmployeeRole] Getting role for employee email: {}", email);
    Employee employee = employeeRepository.findByEmail(email);
    if (employee == null) {
      log.warn("[EmployeeServiceImpl:getEmployeeRole] No employee found for email: {} when querying role", email);
      return null;
    }
    return employee.getRole();
  }

  @Override
  public Employee getEmployeeByEmail(String email) {
    log.debug("[EmployeeServiceImpl:getEmployeeByEmail] Searching for employee by email: {}", email);
    return employeeRepository.findByEmail(email);
  }
}
