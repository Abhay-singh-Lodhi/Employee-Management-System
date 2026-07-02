package models;

import io.ebean.Finder;
import io.ebean.Model;
import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonBackReference;

import java.time.LocalDate;

@Entity
@Table(name = "leave_requests")
public class LeaveRequest extends Model {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @ManyToOne @JsonBackReference private Employee employee;

  private LocalDate startDate;

  private LocalDate endDate;

  private String reason;

  private String status;

  private LocalDate appliedOn;

  public static final Finder<Long, LeaveRequest> find = new Finder<>(LeaveRequest.class);

  public Long getId() {
    return id;
  }

  public Employee getEmployee() {
    return employee;
  }

  public LocalDate getStartDate() {
    return startDate;
  }

  public LocalDate getEndDate() {
    return endDate;
  }

  public String getReason() {
    return reason;
  }

  public void setId(Long id) {
    this.id = id;
  }

  public LocalDate getAppliedOn() {
    return appliedOn;
  }

  public String getStatus() {
    return status;
  }

  public void setEmployee(Employee employee) {
    this.employee = employee;
  }

  public void setStartDate(LocalDate startDate) {
    this.startDate = startDate;
  }

  public void setEndDate(LocalDate endDate) {
    this.endDate = endDate;
  }

  public void setReason(String reason) {
    this.reason = reason;
  }

  public void setStatus(String pending) {
    this.status = pending;
  }

  public void setAppliedOn(LocalDate now) {
    this.appliedOn = now;
  }
}
