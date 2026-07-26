package repositories.impl;

import lombok.extern.slf4j.Slf4j;
import models.Employee;
import repositories.EmployeeRepository;

import javax.inject.Singleton;
import java.util.List;

@Slf4j
@Singleton
public class EmployeeRepositoryImpl implements EmployeeRepository {

  @Override
  public int countEmployees() {
    log.trace("[EmployeeRepositoryImpl:countEmployees] Querying count of active employees");
    return Employee.find.query().where().ne("status", "DELETED").findCount();
  }

  @Override
  public List<Employee> getRecentEmployees(int limit) {
    log.trace("[EmployeeRepositoryImpl:getRecentEmployees] Querying {} most recent active employees", limit);
    return Employee.find.query().where().ne("status", "DELETED").orderBy("id desc").setMaxRows(limit).findList();
  }

  @Override
  public void save(Employee employee) {
    log.debug("[EmployeeRepositoryImpl:save] Saving employee entity to database: {}", employee.getEmail());
    employee.save();
  }

  @Override
  public void update(Employee employee) {
    log.debug("[EmployeeRepositoryImpl:update] Updating employee entity in database for ID: {}", employee.getId());
    employee.update();
  }

  @Override
  public void delete(Employee employee) {
    log.debug("[EmployeeRepositoryImpl:delete] Soft deleting employee entity in database for ID: {}", employee.getId());
    employee.setStatus("DELETED");
    employee.update();
  }

  @Override
  public Employee findById(Long id) {
    log.trace("[EmployeeRepositoryImpl:findById] Finding active employee by ID: {}", id);
    Employee employee = Employee.find.byId(id);
    if (employee != null && "DELETED".equalsIgnoreCase(employee.getStatus())) {
      return null;
    }
    return employee;
  }

  @Override
  public List<Employee> search(String keyword, String department) {
    return search(keyword, department, 1, Integer.MAX_VALUE);
  }

  @Override
  public List<Employee> search(String keyword, String department, int page, int pageSize) {
    log.debug("[EmployeeRepositoryImpl:search] Searching employees keyword='{}', department='{}', page={}, pageSize={}", keyword, department, page, pageSize);

    io.ebean.Query<Employee> query = Employee.find.query();
    query.where().ne("status", "DELETED");

    if (keyword != null && !keyword.trim().isEmpty()) {
      query.where().or().icontains("name", keyword.trim()).icontains("email", keyword.trim()).endOr();
    }

    if (department != null && !department.trim().isEmpty()) {
      query.where().eq("department", department.trim());
    }

    int safePage = Math.max(1, page);
    int safePageSize = Math.max(1, pageSize);
    query.setFirstRow((safePage - 1) * safePageSize).setMaxRows(safePageSize);

    return query.findList();
  }

  @Override
  public Employee findByEmail(String email) {
    log.trace("[EmployeeRepositoryImpl:findByEmail] Finding active employee by email: {}", email);
    return Employee.find.query().where().eq("email", email).ne("status", "DELETED").findOne();
  }
}
