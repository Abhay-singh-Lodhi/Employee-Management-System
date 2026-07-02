package services.impl;

import models.Employee;
import org.mindrot.jbcrypt.BCrypt;
import repositories.EmployeeRepository;
import services.AuthService;

import javax.inject.Inject;
import javax.inject.Singleton;

@Singleton
public class AuthServiceImpl implements AuthService {

  @Inject private EmployeeRepository employeeRepository;

  @Override
  public boolean loginUser(String email, String password) {

    Employee employee = employeeRepository.findByEmail(email);

    if (employee == null) {
      return false;
    }

    return BCrypt.checkpw(password, employee.getPassword());
  }

  @Override
  // generate pass
  public String generatePassword(String email) {

    int atIndex = email.indexOf("@");

    if (atIndex == -1) {
      throw new IllegalArgumentException("Invalid email");
    }

    return email.substring(0, atIndex);
  }

  @Override
  public boolean EditPassword(String email, String original_password, String new_password) {

    Employee employee = employeeRepository.findByEmail(email);

    if (employee == null) {
      return false;
    }

    String oldPassHash = employee.getPassword();

    boolean isMatch = BCrypt.checkpw(original_password, oldPassHash);

    if (!isMatch) {
      return false;
    }

    String newPassHash = BCrypt.hashpw(new_password, BCrypt.gensalt());

    employee.setPassword(newPassHash);
    employeeRepository.update(employee);
    return true;
  }
}
