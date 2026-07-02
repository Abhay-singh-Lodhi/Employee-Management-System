package services;

public interface AuthService {
  boolean loginUser(String email, String password);

  String generatePassword(String email);

  boolean EditPassword(String email, String original_password, String new_password);
}
