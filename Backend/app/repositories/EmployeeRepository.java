package repositories;

import models.Employee;

import java.util.List;

public interface EmployeeRepository {

    int countEmployees();

    List<Employee> getRecentEmployees(int limit);

    void save(Employee employee);

    Employee findById(Long id);

    List<Employee> search(String keyword, String department);

    List<Employee> search(String keyword, String department, int page, int pageSize);

    void update(Employee employee);

    void delete(Employee employee);

    Employee findByEmail(String email);
}
