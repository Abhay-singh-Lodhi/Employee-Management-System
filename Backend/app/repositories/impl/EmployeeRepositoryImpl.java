package repositories.impl;

import models.Employee;
import repositories.EmployeeRepository;

import javax.inject.Singleton;
import java.util.List;

@Singleton
public class EmployeeRepositoryImpl implements EmployeeRepository {

  @Override
  public int countEmployees() {
    return Employee.find.query().findCount();
  }

  @Override
  public List<Employee> getRecentEmployees(int limit) {
    return Employee.find.query().orderBy("id desc").setMaxRows(limit).findList();
  }

  @Override
  public void save(Employee employee) {
    employee.save();
  }

  @Override
  public void update(Employee employee) {
    employee.update();
  }

  @Override
  public void delete(Employee employee) {
    employee.delete();
  }

  @Override
  public Employee findById(Long id) {
    return Employee.find.byId(id);
  }

  @Override
  public List<Employee> search(String keyword, String department) {

    io.ebean.Query<Employee> query = Employee.find.query();

    if (keyword != null && !keyword.isEmpty()) {
      query.where().or().icontains("name", keyword).icontains("email", keyword).endOr();
    }

    if (department != null && !department.isEmpty()) {

      query.where().eq("department", department);
    }

    return query.findList();
  }

  @Override
  public Employee findByEmail(String email) {
    return Employee.find.query().where().eq("email", email).findOne();
  }
}
