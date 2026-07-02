package actions;

import annotations.RequireRole;
import play.mvc.*;

import java.util.concurrent.CompletableFuture;
import java.util.concurrent.CompletionStage;

public class RoleAction extends Action<RequireRole> {

  @Override
  public CompletionStage<Result> call(Http.Request request) {

    String requiredRole = configuration.value();

    String currentRole = request.session().getOptional("role").orElse("");

    if (!requiredRole.equals(currentRole)) {
      return CompletableFuture.completedFuture(Results.forbidden("Access Denied"));
    }
    return delegate.call(request);
  }
}
