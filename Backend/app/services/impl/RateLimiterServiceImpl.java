package services.impl;

import lombok.extern.slf4j.Slf4j;
import ratelimiter.TokenBucket;
import services.RateLimiterService;

import javax.inject.Singleton;
import java.util.concurrent.ConcurrentHashMap;

@Slf4j
@Singleton
public class RateLimiterServiceImpl implements RateLimiterService {

  private final ConcurrentHashMap<String, TokenBucket> buckets = new ConcurrentHashMap<>();

  public boolean allow(String key, int capacity, double refillRate) {
    TokenBucket bucket = buckets.computeIfAbsent(key, k -> {
      log.debug("Creating new token bucket for rate limit key: {}", k);
      return new TokenBucket(capacity, refillRate);
    });

    boolean allowed = bucket.allowRequest();
    if (!allowed) {
      log.warn("Rate limit exceeded for key: {}", key);
    }
    return allowed;
  }
}
