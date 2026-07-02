package services.impl;

import ratelimiter.TokenBucket;
import services.RateLimiterService;

import javax.inject.Singleton;
import java.util.concurrent.ConcurrentHashMap;

@Singleton
public class RateLimiterServiceImpl implements RateLimiterService {

  private final ConcurrentHashMap<String, TokenBucket> buckets = new ConcurrentHashMap<>();

  public boolean allow(String key, int capacity, double refillRate) {

    TokenBucket bucket = buckets.computeIfAbsent(key, k -> new TokenBucket(capacity, refillRate));

    return bucket.allowRequest();
  }
}
