package services.impl;

import models.Employee;
import models.LeaveRequest;
import play.mvc.Http;
import repositories.EmployeeRepository;
import repositories.LeaveRequestRepository;
import services.LeaveService;

import javax.inject.Inject;
import javax.inject.Singleton;
import java.time.LocalDate;
import java.util.List;

import com.fasterxml.jackson.databind.JsonNode;

@Singleton
public class LeaveServiceImpl implements LeaveService {

  private final EmployeeRepository employeeRepository;
  private final LeaveRequestRepository leaveRequestRepository;

  @Inject
  public LeaveServiceImpl(
      EmployeeRepository employeeRepository, LeaveRequestRepository leaveRequestRepository) {
    this.employeeRepository = employeeRepository;
    this.leaveRequestRepository = leaveRequestRepository;
  }

  @Override
  public void applyLeave(JsonNode data, Http.Request request) throws Exception {

    String email = request.session().getOptional("EmployeeEmail").orElse(null);

    if (email == null) {
      throw new Exception("User not logged in");
    }

    Employee employee = employeeRepository.findByEmail(email);

    if (employee == null) {
      throw new Exception("Employee not found");
    }

    if (data == null
        || data.get("startDate") == null
        || data.get("endDate") == null
        || data.get("reason") == null) {

      throw new Exception("Missing required fields");
    }

    LeaveRequest leave = new LeaveRequest();

    leave.setEmployee(employee);

    leave.setStartDate(LocalDate.parse(data.get("startDate").asText()));

    leave.setEndDate(LocalDate.parse(data.get("endDate").asText()));

    leave.setReason(data.get("reason").asText());

    leave.setStatus("PENDING");

    leave.setAppliedOn(LocalDate.now());

    leaveRequestRepository.save(leave);
  }

  @Override
  public List<LeaveRequest> getLeaves(String status) {

    if (status == null || status.trim().isEmpty()) {

      return leaveRequestRepository.findAll();
    }

    return leaveRequestRepository.findByStatus(status);
  }

  @Override
  public void approveLeave(Long id) throws Exception {

    LeaveRequest leave = leaveRequestRepository.findById(id);

    leave.setStatus("APPROVED");

    leaveRequestRepository.update(leave);
  }

  @Override
  public void rejectLeave(Long id) throws Exception {

    LeaveRequest leave = leaveRequestRepository.findById(id);

    leave.setStatus("REJECTED");

    leaveRequestRepository.update(leave);
  }
}
