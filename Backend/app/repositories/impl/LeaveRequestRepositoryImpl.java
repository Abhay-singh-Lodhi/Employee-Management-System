package repositories.impl;

import lombok.extern.slf4j.Slf4j;
import models.LeaveRequest;
import repositories.LeaveRequestRepository;

import javax.inject.Singleton;
import java.util.List;

@Slf4j
@Singleton
public class LeaveRequestRepositoryImpl implements LeaveRequestRepository {

  @Override
  public int countByStatus(String status) {
    log.trace("Counting leave requests with status: {}", status);
    return LeaveRequest.find.query().where().eq("status", status).findCount();
  }

  @Override
  public List<LeaveRequest> findByEmployeeId(Long employeeId) {
    log.trace("Finding leave requests for employee ID: {}", employeeId);
    return LeaveRequest.find.query().where().eq("employee.id", employeeId).findList();
  }

  @Override
  public List<LeaveRequest> getRecentLeaves(int limit) {
    log.trace("Querying {} most recent leave requests", limit);
    return LeaveRequest.find
        .query()
        .fetch("employee")
        .orderBy("id desc")
        .setMaxRows(limit)
        .findList();
  }

  @Override
  public void save(LeaveRequest leaveRequest) {
    log.debug("Saving new leave request entity to database");
    leaveRequest.save();
  }

  @Override
  public void update(LeaveRequest leaveRequest) {
    log.debug("Updating leave request ID {} in database", leaveRequest.getId());
    leaveRequest.update();
  }

  @Override
  public void delete(LeaveRequest leaveRequest) {
    log.debug("Deleting leave request ID {} from database", leaveRequest.getId());
    leaveRequest.delete();
  }

  @Override
  public List<LeaveRequest> findAll() {
    return findAll(1, Integer.MAX_VALUE);
  }

  @Override
  public List<LeaveRequest> findAll(int page, int pageSize) {
    log.trace("[LeaveRequestRepositoryImpl:findAll] Finding all leave requests (page={}, pageSize={})", page, pageSize);
    int safePage = Math.max(1, page);
    int safePageSize = Math.max(1, pageSize);
    return LeaveRequest.find
        .query()
        .fetch("employee")
        .orderBy("appliedOn desc")
        .setFirstRow((safePage - 1) * safePageSize)
        .setMaxRows(safePageSize)
        .findList();
  }

  @Override
  public List<LeaveRequest> findByStatus(String status) {
    return findByStatus(status, 1, Integer.MAX_VALUE);
  }

  @Override
  public List<LeaveRequest> findByStatus(String status, int page, int pageSize) {
    log.trace("[LeaveRequestRepositoryImpl:findByStatus] Finding leave requests by status: {} (page={}, pageSize={})", status, page, pageSize);
    int safePage = Math.max(1, page);
    int safePageSize = Math.max(1, pageSize);
    return LeaveRequest.find
        .query()
        .fetch("employee")
        .where()
        .eq("status", status)
        .orderBy("appliedOn desc")
        .setFirstRow((safePage - 1) * safePageSize)
        .setMaxRows(safePageSize)
        .findList();
  }

  @Override
  public LeaveRequest findById(Long id) {
    log.trace("Finding leave request by ID: {}", id);
    return LeaveRequest.find.byId(id);
  }
}
