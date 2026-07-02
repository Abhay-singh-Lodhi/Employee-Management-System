package repositories;

import models.LeaveRequest;

import java.util.List;

public interface LeaveRequestRepository {
  List<LeaveRequest> getRecentLeaves(int limit);

  int countByStatus(String status);

  List<LeaveRequest> findByEmployeeId(Long employeeId);

  void save(LeaveRequest leaveRequest);

  void update(LeaveRequest leaveRequest);

  void delete(LeaveRequest leave);

  List<LeaveRequest> findAll();

  List<LeaveRequest> findByStatus(String status);

  LeaveRequest findById(Long id);
}
