package actions;

import annotations.RequireRole;
import com.fasterxml.jackson.databind.JsonNode;
import lombok.extern.slf4j.Slf4j;
import play.mvc.*;
import utils.JwtUtil;

import java.util.concurrent.CompletableFuture;
import java.util.concurrent.CompletionStage;

@Slf4j
public class RoleAction extends Action<RequireRole> {

  @Override
  public CompletionStage<Result> call(Http.Request request) {
    String requiredRole = configuration.value();
    String currentRole = "";

    // 1. Check Authorization Bearer Header
    String authHeader = request.header("Authorization").orElse(null);
    if (authHeader != null && authHeader.startsWith("Bearer ")) {
      String token = authHeader.substring(7).trim();
      JsonNode payload = JwtUtil.verifyAndDecodeToken(token);
      if (payload != null && payload.has("role")) {
        currentRole = payload.get("role").asText();
        log.debug("[RoleAction:call] Authenticated via JWT for user '{}' with role '{}'", payload.get("email").asText(), currentRole);
      }
    }

    // 2. Fallback to Session Cookie if no valid Bearer token
    if (currentRole.isEmpty()) {
      currentRole = request.session().getOptional("role").orElse("");
    }

    if (!requiredRole.equals(currentRole)) {
      log.warn(
          "[RoleAction:call] Authorization failed for path '{}': required='{}', current='{}'",
          request.path(),
          requiredRole,
          currentRole);
      return CompletableFuture.completedFuture(Results.forbidden("Access Denied"));
    }

    log.debug("[RoleAction:call] Authorization passed for path '{}' with role '{}'", request.path(), currentRole);
    return delegate.call(request);
  }
}
