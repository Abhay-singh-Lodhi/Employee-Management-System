package actions;

import annotations.RateLimit;
import play.mvc.*;
import services.RateLimiterService;
import utils.ResponseUtil;
import javax.inject.Inject;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.CompletionStage;

public class RateLimitAction extends Action<RateLimit> {

  private final RateLimiterService rateLimiterService;

  @Inject
  public RateLimitAction(RateLimiterService rateLimiterService) {
    this.rateLimiterService = rateLimiterService;
  }

  @Override
  public CompletionStage<Result> call(Http.Request request) {

    String ip = request.remoteAddress();

    boolean allowed =
        rateLimiterService.allow(ip, configuration.capacity(), configuration.refillRate());

    if (!allowed) {
      return CompletableFuture.completedFuture(
          Results.tooManyRequests(
              ResponseUtil.error("Too many requests. Please try again in a few seconds.")));
    }
    return delegate.call(request);
  }
}
