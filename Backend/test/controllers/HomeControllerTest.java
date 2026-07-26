package controllers;

import com.fasterxml.jackson.databind.node.ObjectNode;
import org.junit.Test;
import play.Application;
import play.inject.guice.GuiceApplicationBuilder;
import play.libs.Json;
import play.mvc.Http;
import play.mvc.Result;
import play.test.WithApplication;

import static org.junit.Assert.assertEquals;
import static play.mvc.Http.Status.BAD_REQUEST;
import static play.mvc.Http.Status.OK;
import static play.test.Helpers.POST;
import static play.test.Helpers.route;

public class HomeControllerTest extends WithApplication {

    @Override
    protected Application provideApplication() {
        return new GuiceApplicationBuilder().build();
    }

    @Test
    public void testCheckEmailEndpoint() {
        ObjectNode json = Json.newObject();
        json.put("email", "test@example.com");

        Http.RequestBuilder request = new Http.RequestBuilder()
                .method(POST)
                .uri("/api/employees/check-email")
                .bodyJson(json);

        Result result = route(app, request);
        assertEquals(OK, result.status());
    }

    @Test
    public void testLoginWithMissingCredentials() {
        ObjectNode json = Json.newObject();

        Http.RequestBuilder request = new Http.RequestBuilder()
                .method(POST)
                .uri("/login")
                .bodyJson(json);

        Result result = route(app, request);
        assertEquals(BAD_REQUEST, result.status());
    }
}

