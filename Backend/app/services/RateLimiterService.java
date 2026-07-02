package services;

public interface RateLimiterService {
  boolean allow(String key, int capacity, double refillRate);
}
