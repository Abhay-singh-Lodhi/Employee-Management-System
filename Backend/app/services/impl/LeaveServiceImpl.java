package services.impl;

import com.fasterxml.jackson.databind.JsonNode;
import lombok.extern.slf4j.Slf4j;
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

@Slf4j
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
    String email = null;
    String authHeader = request.header("Authorization").orElse(null);
    if (authHeader != null && authHeader.startsWith("Bearer ")) {
      JsonNode payload = utils.JwtUtil.verifyAndDecodeToken(authHeader.substring(7).trim());
      if (payload != null && payload.has("email")) {
        email = payload.get("email").asText();
      }
    }
    if (email == null) {
      email = request.session().getOptional("EmployeeEmail").orElse(null);
    }

    if (email == null) {
      log.warn("[LeaveServiceImpl:applyLeave] Leave application rejected: User not logged in");
      throw new Exception("User not logged in");
    }

    log.info("[LeaveServiceImpl:applyLeave] Processing leave application for employee: {}", email);

    Employee employee = employeeRepository.findByEmail(email);

    if (employee == null) {
      log.warn("[LeaveServiceImpl:applyLeave] Leave application rejected: Employee with email {} not found", email);
      throw new Exception("Employee not found");
    }

    if (data == null
        || data.get("startDate") == null
        || data.get("endDate") == null
        || data.get("reason") == null) {
      log.warn("[LeaveServiceImpl:applyLeave] Leave application rejected: Missing required fields for {}", email);
      throw new Exception("Missing required fields (startDate, endDate, reason)");
    }

    io.ebean.Transaction transaction = io.ebean.DB.beginTransaction();
    try {
      LeaveRequest leave = new LeaveRequest();
      leave.setEmployee(employee);
      leave.setStartDate(LocalDate.parse(data.get("startDate").asText()));
      leave.setEndDate(LocalDate.parse(data.get("endDate").asText()));
      leave.setReason(data.get("reason").asText());
      leave.setStatus("PENDING");
      leave.setAppliedOn(LocalDate.now());

      leaveRequestRepository.save(leave);
      transaction.commit();
      log.info("[LeaveServiceImpl:applyLeave] Leave request successfully submitted for {} (Leave ID: {})", email, leave.getId());
    } finally {
      transaction.end();
    }
  }

  @Override
  public List<LeaveRequest> getLeaves(String status) {
    return getLeaves(status, 1, Integer.MAX_VALUE);
  }

  @Override
  public List<LeaveRequest> getLeaves(String status, int page, int pageSize) {
    log.debug("[LeaveServiceImpl:getLeaves] Retrieving leave requests status: '{}', page={}, pageSize={}", status, page, pageSize);

    if (status == null || status.trim().isEmpty()) {
      return leaveRequestRepository.findAll(page, pageSize);
    }

    return leaveRequestRepository.findByStatus(status, page, pageSize);
  }

  @Override
  public void approveLeave(Long id) throws Exception {
    log.info("[LeaveServiceImpl:approveLeave] Approving leave request ID: {}", id);

    LeaveRequest leave = leaveRequestRepository.findById(id);
    if (leave == null) {
      log.warn("[LeaveServiceImpl:approveLeave] Approval failed: Leave request ID {} not found", id);
      throw new Exception("Leave request not found with ID: " + id);
    }

    io.ebean.Transaction transaction = io.ebean.DB.beginTransaction();
    try {
      leave.setStatus("APPROVED");
      leaveRequestRepository.update(leave);
      transaction.commit();
      log.info("[LeaveServiceImpl:approveLeave] Leave request ID {} status updated to APPROVED", id);
    } finally {
      transaction.end();
    }
  }

  @Override
  public void rejectLeave(Long id) throws Exception {
    log.info("[LeaveServiceImpl:rejectLeave] Rejecting leave request ID: {}", id);

    LeaveRequest leave = leaveRequestRepository.findById(id);
    if (leave == null) {
      log.warn("[LeaveServiceImpl:rejectLeave] Rejection failed: Leave request ID {} not found", id);
      throw new Exception("Leave request not found with ID: " + id);
    }

    io.ebean.Transaction transaction = io.ebean.DB.beginTransaction();
    try {
      leave.setStatus("REJECTED");
      leaveRequestRepository.update(leave);
      transaction.commit();
      log.info("[LeaveServiceImpl:rejectLeave] Leave request ID {} status updated to REJECTED", id);
    } finally {
      transaction.end();
    }
  }
}

