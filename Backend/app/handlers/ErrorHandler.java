package handlers;

import com.fasterxml.jackson.databind.JsonNode;
import lombok.extern.slf4j.Slf4j;
import play.http.HttpErrorHandler;
import play.mvc.Http;
import play.mvc.Result;
import play.mvc.Results;
import utils.ResponseUtil;

import javax.inject.Singleton;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.CompletionStage;

@Slf4j
@Singleton
public class ErrorHandler implements HttpErrorHandler {

  @Override
  public CompletionStage<Result> onClientError(Http.RequestHeader request, int statusCode, String message) {
    log.warn("[ErrorHandler:onClientError] Client error {} on {} {}: {}", statusCode, request.method(), request.uri(), message);
    JsonNode response = ResponseUtil.error(message != null && !message.isEmpty() ? message : "Client Error");

    if (statusCode == 404) {
      return CompletableFuture.completedFuture(Results.notFound(response));
    } else if (statusCode == 400) {
      return CompletableFuture.completedFuture(Results.badRequest(response));
    } else if (statusCode == 403) {
      return CompletableFuture.completedFuture(Results.forbidden(response));
    } else if (statusCode == 401) {
      return CompletableFuture.completedFuture(Results.unauthorized(response));
    }

    return CompletableFuture.completedFuture(Results.status(statusCode, response));
  }

  @Override
  public CompletionStage<Result> onServerError(Http.RequestHeader request, Throwable exception) {
    log.error("[ErrorHandler:onServerError] Unhandled server error on {} {}: {}", request.method(), request.uri(), exception.getMessage(), exception);
    String errorMessage = exception.getMessage() != null ? exception.getMessage() : "Internal Server Error";
    return CompletableFuture.completedFuture(Results.internalServerError(ResponseUtil.error(errorMessage)));
  }
}
