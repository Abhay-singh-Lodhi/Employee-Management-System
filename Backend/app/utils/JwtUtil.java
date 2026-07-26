package utils;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import lombok.extern.slf4j.Slf4j;
import play.libs.Json;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.util.Base64;

@Slf4j
public class JwtUtil {

  private static final String SECRET_KEY = "EMS_SECRET_KEY_SUPER_SECURE_JWT_TOKEN_2026_AGY";
  private static final long EXPIRATION_TIME_MS = 24 * 60 * 60 * 1000L; // 24 hours

  public static String generateToken(String email, String role) {
    try {
      ObjectNode headerJson = Json.newObject();
      headerJson.put("alg", "HS256");
      headerJson.put("typ", "JWT");
      String encodedHeader = base64UrlEncode(headerJson.toString().getBytes(StandardCharsets.UTF_8));

      long now = System.currentTimeMillis();
      ObjectNode payloadJson = Json.newObject();
      payloadJson.put("email", email);
      payloadJson.put("role", role);
      payloadJson.put("iat", now / 1000);
      payloadJson.put("exp", (now + EXPIRATION_TIME_MS) / 1000);
      String encodedPayload = base64UrlEncode(payloadJson.toString().getBytes(StandardCharsets.UTF_8));

      String dataToSign = encodedHeader + "." + encodedPayload;
      String signature = hmacSha256(dataToSign, SECRET_KEY);

      return dataToSign + "." + signature;
    } catch (Exception e) {
      log.error("[JwtUtil:generateToken] Failed to generate JWT token for email {}", email, e);
      throw new RuntimeException("Token generation failed", e);
    }
  }

  public static JsonNode verifyAndDecodeToken(String token) {
    if (token == null || token.trim().isEmpty()) {
      return null;
    }

    try {
      String[] parts = token.split("\\.");
      if (parts.length != 3) {
        log.warn("[JwtUtil:verifyAndDecodeToken] Invalid JWT structure");
        return null;
      }

      String encodedHeader = parts[0];
      String encodedPayload = parts[1];
      String providedSignature = parts[2];

      String expectedSignature = hmacSha256(encodedHeader + "." + encodedPayload, SECRET_KEY);
      if (!expectedSignature.equals(providedSignature)) {
        log.warn("[JwtUtil:verifyAndDecodeToken] JWT signature mismatch");
        return null;
      }

      byte[] payloadBytes = base64UrlDecode(encodedPayload);
      JsonNode payload = Json.parse(new String(payloadBytes, StandardCharsets.UTF_8));

      long exp = payload.has("exp") ? payload.get("exp").asLong() : 0;
      long nowInSeconds = System.currentTimeMillis() / 1000;
      if (exp < nowInSeconds) {
        log.warn("[JwtUtil:verifyAndDecodeToken] JWT token has expired");
        return null;
      }

      return payload;
    } catch (Exception e) {
      log.warn("[JwtUtil:verifyAndDecodeToken] Error verifying JWT token: {}", e.getMessage());
      return null;
    }
  }

  private static String hmacSha256(String data, String key) throws Exception {
    Mac mac = Mac.getInstance("HmacSHA256");
    SecretKeySpec secretKey = new SecretKeySpec(key.getBytes(StandardCharsets.UTF_8), "HmacSHA256");
    mac.init(secretKey);
    byte[] hash = mac.doFinal(data.getBytes(StandardCharsets.UTF_8));
    return base64UrlEncode(hash);
  }

  private static String base64UrlEncode(byte[] bytes) {
    return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
  }

  private static byte[] base64UrlDecode(String str) {
    return Base64.getUrlDecoder().decode(str);
  }
}
