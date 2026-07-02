package dto;

import models.Employee;
import models.LeaveRequest;

import java.util.List;

public class DashboardStatsDTO {

  public long totalEmployees;
  public long pendingLeaves;
  public long approvedLeaves;
  public long rejectedLeaves;
  public List<LeaveRequest> recentLeaves;
  public List<Employee> recentEmployees;

  public List<Employee> getRecentEmployees() {
    return recentEmployees;
  }

  public void setRecentEmployees(List<Employee> recentEmployees) {
    this.recentEmployees = recentEmployees;
  }

  public List<LeaveRequest> getRecentLeaves() {
    return recentLeaves;
  }

  public void setRecentLeaves(List<LeaveRequest> recentLeaves) {
    this.recentLeaves = recentLeaves;
  }

  public long getRejectedLeaves() {
    return rejectedLeaves;
  }

  public void setRejectedLeaves(long rejectedLeaves) {
    this.rejectedLeaves = rejectedLeaves;
  }

  public long getApprovedLeaves() {
    return approvedLeaves;
  }

  public void setApprovedLeaves(long approvedLeaves) {
    this.approvedLeaves = approvedLeaves;
  }

  public long getPendingLeaves() {
    return pendingLeaves;
  }

  public void setPendingLeaves(long pendingLeaves) {
    this.pendingLeaves = pendingLeaves;
  }

  public long getTotalEmployees() {
    return totalEmployees;
  }

  public void setTotalEmployees(long totalEmployees) {
    this.totalEmployees = totalEmployees;
  }
}
