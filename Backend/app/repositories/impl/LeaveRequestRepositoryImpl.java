package repositories.impl;

import models.LeaveRequest;
import repositories.LeaveRequestRepository;

import javax.inject.Singleton;
import java.util.List;

@Singleton
public class LeaveRequestRepositoryImpl implements LeaveRequestRepository {

  @Override
  public int countByStatus(String status) {

    return LeaveRequest.find.query().where().eq("status", status).findCount();
  }

  @Override
  public List<LeaveRequest> findByEmployeeId(Long employeeId) {

    return LeaveRequest.find.query().where().eq("employee.id", employeeId).findList();
  }

  @Override
  public List<LeaveRequest> getRecentLeaves(int limit) {

    return LeaveRequest.find
        .query()
        .fetch("employee")
        .orderBy("id desc")
        .setMaxRows(limit)
        .findList();
  }

  @Override
  public void save(LeaveRequest leaveRequest) {
    leaveRequest.save();
  }

  @Override
  public void update(LeaveRequest leaveRequest) {
    leaveRequest.update();
  }

  @Override
  public void delete(LeaveRequest leaveRequest) {
    leaveRequest.delete();
  }

  @Override
  public List<LeaveRequest> findAll() {

    return LeaveRequest.find.query().fetch("employee").orderBy("appliedOn desc").findList();
  }

  @Override
  public List<LeaveRequest> findByStatus(String status) {

    return LeaveRequest.find
        .query()
        .fetch("employee")
        .where()
        .eq("status", status)
        .orderBy("appliedOn desc")
        .findList();
  }

  @Override
  public LeaveRequest findById(Long id) {
    return LeaveRequest.find.byId(id);
  }
}
