package controllers;

import annotations.RequireRole;
import play.libs.Json;
import models.LeaveRequest;
import play.mvc.Controller;
import play.mvc.Http;
import play.mvc.Result;
import services.impl.LeaveServiceImpl;

import javax.inject.Inject;
import java.util.List;
import java.util.stream.Collectors;

import dto.LeaveResponseDTO;
import utils.ResponseUtil;

public class LeaveController extends Controller {

  private final LeaveServiceImpl leaveService;

  @Inject
  public LeaveController(LeaveServiceImpl leaveService) {
    this.leaveService = leaveService;
  }

  // List Leaves
  @RequireRole("ADMIN")
  public Result getLeavesApi(Http.Request request) {

    try {

      String status = request.getQueryString("status");

      List<LeaveRequest> leaves = leaveService.getLeaves(status);

      List<LeaveResponseDTO> response =
          leaves.stream()
              .map(
                  leave -> {
                    LeaveResponseDTO dto = new LeaveResponseDTO();

                    dto.id = leave.getId();

                    dto.employeeName = leave.getEmployee().getName();

                    dto.startDate = leave.getStartDate();

                    dto.endDate = leave.getEndDate();

                    dto.reason = leave.getReason();

                    dto.status = leave.getStatus();

                    dto.appliedOn = leave.getAppliedOn();

                    return dto;
                  })
              .collect(Collectors.toList());
      return ok(Json.toJson(response));

    } catch (Exception e) {

      return internalServerError(ResponseUtil.error(e.getMessage()));
    }
  }

  // Approve Leave
  @RequireRole("ADMIN")
  public Result approveLeaveApi(Long id, Http.Request request) {

    try {
      leaveService.approveLeave(id);

      return ok(ResponseUtil.success("leave Approved Successfully"));

    } catch (Exception e) {

      return internalServerError(ResponseUtil.error(e.getMessage()));
    }
  }

  // Reject Leave
  @RequireRole("ADMIN")
  public Result rejectLeaveApi(Long id, Http.Request request) {

    try {

      leaveService.rejectLeave(id);

      return ok(ResponseUtil.success("leave Rejected Successfully"));

    } catch (Exception e) {

      return internalServerError(ResponseUtil.error(e.getMessage()));
    }
  }
}
