package controllers;

import annotations.RequireRole;
import dto.DashboardStatsDTO;
import lombok.extern.slf4j.Slf4j;
import play.libs.Json;
import play.mvc.*;
import services.impl.DashboardServiceImpl;
import utils.ResponseUtil;

import javax.inject.Inject;

@Slf4j
public class DashboardController extends Controller {
  private final DashboardServiceImpl dashboardService;

  @Inject
  public DashboardController(DashboardServiceImpl dashboardService) {
    this.dashboardService = dashboardService;
  }

  // dashboard Page
  @RequireRole("ADMIN")
  public Result getDashboardStats(Http.Request request) {
    log.info("[DashboardController:getDashboardStats] Fetching admin dashboard stats");

    String userEmail = request.session().get("EmployeeEmail").orElse(null);

    if (userEmail == null) {
      log.warn("[DashboardController:getDashboardStats] Dashboard stats request rejected: user session missing EmployeeEmail");
      return unauthorized(ResponseUtil.error("Unauthorized"));
    }

    log.debug("[DashboardController:getDashboardStats] User {} requesting dashboard stats", userEmail);
    DashboardStatsDTO stats = dashboardService.getDashboardStats();

    log.info("[DashboardController:getDashboardStats] Successfully fetched dashboard stats for user: {}", userEmail);
    return ok(Json.toJson(stats));
  }
}
