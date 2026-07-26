package controllers;

import annotations.RequireRole;
import dto.LeaveResponseDTO;
import lombok.extern.slf4j.Slf4j;
import models.LeaveRequest;
import play.libs.Json;
import play.mvc.Controller;
import play.mvc.Http;
import play.mvc.Result;
import services.impl.LeaveServiceImpl;
import utils.ResponseUtil;

import javax.inject.Inject;
import java.util.List;
import java.util.stream.Collectors;

@Slf4j
public class LeaveController extends Controller {

  private final LeaveServiceImpl leaveService;

  @Inject
  public LeaveController(LeaveServiceImpl leaveService) {
    this.leaveService = leaveService;
  }

  // List Leaves
  @RequireRole("ADMIN")
  public Result getLeavesApi(Http.Request request) {
    String status = request.getQueryString("status");
    int page = 1;
    int pageSize = 10;

    try {
      if (request.getQueryString("page") != null) {
        page = Math.max(1, Integer.parseInt(request.getQueryString("page")));
      }
      if (request.getQueryString("pageSize") != null) {
        pageSize = Math.max(1, Integer.parseInt(request.getQueryString("pageSize")));
      }
    } catch (NumberFormatException ignored) {}

    log.info("[LeaveController:getLeavesApi] Fetching leave requests list (status='{}', page={}, pageSize={})", status, page, pageSize);

    try {
      List<LeaveRequest> leaves = leaveService.getLeaves(status, page, pageSize);

      List<LeaveResponseDTO> response =
          leaves.stream()
              .map(
                  leave -> {
                    LeaveResponseDTO dto = new LeaveResponseDTO();
                    dto.id = leave.getId();
                    dto.employeeName = leave.getEmployee() != null ? leave.getEmployee().getName() : "Unknown";
                    dto.startDate = leave.getStartDate();
                    dto.endDate = leave.getEndDate();
                    dto.reason = leave.getReason();
                    dto.status = leave.getStatus();
                    dto.appliedOn = leave.getAppliedOn();
                    return dto;
                  })
              .collect(Collectors.toList());

      log.debug("[LeaveController:getLeavesApi] Found {} leave requests", response.size());
      return ok(Json.toJson(response));

    } catch (Exception e) {
      log.error("[LeaveController:getLeavesApi] Failed to fetch leaves list: {}", e.getMessage(), e);
      return internalServerError(ResponseUtil.error(e.getMessage()));
    }
  }

  // Approve Leave
  @RequireRole("ADMIN")
  public Result approveLeaveApi(Long id, Http.Request request) {
    log.info("[LeaveController:approveLeaveApi] Received request to approve leave request ID: {}", id);

    try {
      leaveService.approveLeave(id);
      log.info("[LeaveController:approveLeaveApi] Leave request ID {} approved successfully", id);
      return ok(ResponseUtil.success("leave Approved Successfully"));

    } catch (Exception e) {
      log.error("[LeaveController:approveLeaveApi] Failed to approve leave request ID {}: {}", id, e.getMessage(), e);
      return internalServerError(ResponseUtil.error(e.getMessage()));
    }
  }

  // Reject Leave
  @RequireRole("ADMIN")
  public Result rejectLeaveApi(Long id, Http.Request request) {
    log.info("[LeaveController:rejectLeaveApi] Received request to reject leave request ID: {}", id);

    try {
      leaveService.rejectLeave(id);
      log.info("[LeaveController:rejectLeaveApi] Leave request ID {} rejected successfully", id);
      return ok(ResponseUtil.success("leave Rejected Successfully"));

    } catch (Exception e) {
      log.error("[LeaveController:rejectLeaveApi] Failed to reject leave request ID {}: {}", id, e.getMessage(), e);
      return internalServerError(ResponseUtil.error(e.getMessage()));
    }
  }
}
