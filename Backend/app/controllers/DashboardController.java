package controllers;

import annotations.RequireRole;
import play.libs.Json;
import dto.DashboardStatsDTO;
import play.mvc.*;
import services.impl.DashboardServiceImpl;
import utils.ResponseUtil;

import javax.inject.Inject;

public class DashboardController extends Controller {
  private final DashboardServiceImpl dashboardService;

  @Inject
  public DashboardController(DashboardServiceImpl dashboardService) {
    this.dashboardService = dashboardService;
  }

  // dashboard Page
  @RequireRole("ADMIN")
  public Result getDashboardStats(Http.Request request) {

    String userEmail = request.session().get("EmployeeEmail").orElse(null);

    if (userEmail == null) {
      return unauthorized(ResponseUtil.error("Unauthorized"));
    }

    DashboardStatsDTO stats = dashboardService.getDashboardStats();

    return ok(Json.toJson(stats));
  }
}
