package services.impl;

import dto.DashboardStatsDTO;
import lombok.extern.slf4j.Slf4j;
import repositories.EmployeeRepository;
import repositories.LeaveRequestRepository;
import services.DashboardService;

import javax.inject.Inject;
import javax.inject.Singleton;

@Slf4j
@Singleton
public class DashboardServiceImpl implements DashboardService {

  private final EmployeeRepository employeeRepository;
  private final LeaveRequestRepository leaveRepository;

  @Inject
  public DashboardServiceImpl(
      EmployeeRepository employeeRepository, LeaveRequestRepository leaveRepository) {
    this.employeeRepository = employeeRepository;
    this.leaveRepository = leaveRepository;
  }

  @Override
  public DashboardStatsDTO getDashboardStats() {
    log.debug("[DashboardServiceImpl:getDashboardStats] Calculating dashboard statistics");

    DashboardStatsDTO stats = new DashboardStatsDTO();

    stats.totalEmployees = employeeRepository.countEmployees();
    stats.pendingLeaves = leaveRepository.countByStatus("PENDING");
    stats.approvedLeaves = leaveRepository.countByStatus("APPROVED");
    stats.rejectedLeaves = leaveRepository.countByStatus("REJECTED");
    stats.recentLeaves = leaveRepository.getRecentLeaves(3);
    stats.recentEmployees = employeeRepository.getRecentEmployees(3);

    log.debug(
        "[DashboardServiceImpl:getDashboardStats] Calculated: totalEmployees={}, pendingLeaves={}, approvedLeaves={}, rejectedLeaves={}",
        stats.totalEmployees,
        stats.pendingLeaves,
        stats.approvedLeaves,
        stats.rejectedLeaves);

    return stats;
  }
}
