package ratelimiter;

public class TokenBucket {

  private final int capacity;

  private double tokens;

  private final double refillRate;

  private long lastRefillTimestamp;

  public TokenBucket(int capacity, double refillRate) {
    this.capacity = capacity;
    this.tokens = capacity;
    this.refillRate = refillRate;
    this.lastRefillTimestamp = System.currentTimeMillis();
  }

  public synchronized boolean allowRequest() {

    refill();

    if (tokens >= 1) {
      tokens--;
      return true;
    }

    return false;
  }

  private void refill() {

    long now = System.currentTimeMillis();

    long elapsed = now - lastRefillTimestamp;

    double tokensToAdd = (elapsed / 1000.0) * refillRate;

    if (tokensToAdd > 0) {
      tokens = Math.min(capacity, tokens + tokensToAdd);
      lastRefillTimestamp = now;
    }
  }
}
