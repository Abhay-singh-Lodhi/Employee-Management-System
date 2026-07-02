package utils;

import com.fasterxml.jackson.databind.JsonNode;
import play.libs.Json;

public class ResponseUtil {

  public static JsonNode success(String message) {
    return Json.newObject().put("success", true).put("message", message);
  }

  public static JsonNode error(String message) {
    return Json.newObject().put("success", false).put("message", message);
  }
}
