package models;

import io.ebean.Finder;
import io.ebean.Model;
import jakarta.persistence.*;
import java.time.LocalDate;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import javax.validation.constraints.*;


@Entity
@Table(name = "employees")
public class Employee extends Model {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;


  private String name;

  @Email
  private String email;
  @Max(10)
  @Min(10)
  @Positive
  private String phone;
  private String department;

  @Enumerated(EnumType.STRING)
  @Column(name = "role")
  private Role role;
  private Double salary;
  private String status;
  private LocalDate joining_date;
  private String password;

  @OneToMany(mappedBy = "employee")
  @JsonManagedReference
  private List<LeaveRequest> leaveRequests;

  public String getPassword() {
    return password;
  }

  public void setPassword(String password) {
    this.password = password;
  }

  public Long getId() {
    return id;
  }

  public void setId(Long id) {
    this.id = id;
  }

  public String getName() {
    return name;
  }

  public void setName(String name) {
    this.name = name;
  }

  public String getEmail() {
    return email;
  }

  public void setEmail(String email) {
    this.email = email;
  }

  public String getPhone() {
    return phone;
  }

  public void setPhone(String phone) {
    this.phone = phone;
  }

  public String getDepartment() {
    return department;
  }

  public void setDepartment(String department) {
    this.department = department;
  }

  public Role getRole() {
    return role;
  }

  public void setRole(Role role) {
    this.role = role;
  }

  public Double getSalary() {
    return salary;
  }

  public void setSalary(Double salary) {
    this.salary = salary;
  }

  public String getStatus() {
    return status;
  }

  public void setStatus(String status) {
    this.status = status;
  }

  public LocalDate getJoining_date() {
    return joining_date;
  }

  public void setJoining_date(LocalDate joining_date) {
    this.joining_date = joining_date;
  }

  public List<LeaveRequest> getLeaveRequests() {
    return leaveRequests;
  }

  public void setLeaveRequests(List<LeaveRequest> leaveRequests) {
    this.leaveRequests = leaveRequests;
  }

  public static final Finder<Long, Employee> find = new Finder<>(Employee.class);
}
