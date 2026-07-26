package services.impl;

import lombok.extern.slf4j.Slf4j;
import models.Employee;
import org.mindrot.jbcrypt.BCrypt;
import repositories.EmployeeRepository;
import services.AuthService;

import javax.inject.Inject;
import javax.inject.Singleton;

@Slf4j
@Singleton
public class AuthServiceImpl implements AuthService {

  @Inject private EmployeeRepository employeeRepository;

  @Override
  public boolean loginUser(String email, String password) {
    log.debug("[AuthServiceImpl:loginUser] Verifying login credentials for email: {}", email);

    Employee employee = employeeRepository.findByEmail(email);

    if (employee == null) {
      log.warn("[AuthServiceImpl:loginUser] Login attempt failed: No employee record found for email {}", email);
      return false;
    }

    boolean isMatch = BCrypt.checkpw(password, employee.getPassword());
    if (!isMatch) {
      log.warn("[AuthServiceImpl:loginUser] Login attempt failed: Password mismatch for email {}", email);
    } else {
      log.info("[AuthServiceImpl:loginUser] Credentials verified successfully for email: {}", email);
    }
    return isMatch;
  }

  @Override
  // generate pass
  public String generatePassword(String email) {
    log.debug("[AuthServiceImpl:generatePassword] Generating default password for email: {}", email);

    int atIndex = email.indexOf("@");

    if (atIndex == -1) {
      log.error("[AuthServiceImpl:generatePassword] Failed to generate password: Invalid email format '{}'", email);
      throw new IllegalArgumentException("Invalid email");
    }

    return email.substring(0, atIndex);
  }

  @Override
  public boolean EditPassword(String email, String original_password, String new_password) {
    log.info("[AuthServiceImpl:EditPassword] Attempting password update for user: {}", email);

    Employee employee = employeeRepository.findByEmail(email);

    if (employee == null) {
      log.warn("[AuthServiceImpl:EditPassword] Password edit failed: Employee with email {} not found", email);
      return false;
    }

    String oldPassHash = employee.getPassword();

    boolean isMatch = BCrypt.checkpw(original_password, oldPassHash);

    if (!isMatch) {
      log.warn("[AuthServiceImpl:EditPassword] Password edit failed: Current password did not match for user: {}", email);
      return false;
    }

    String newPassHash = BCrypt.hashpw(new_password, BCrypt.gensalt());

    employee.setPassword(newPassHash);
    employeeRepository.update(employee);
    log.info("[AuthServiceImpl:EditPassword] Password successfully updated in database for user: {}", email);
    return true;
  }
}
