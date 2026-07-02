package annotations;

import actions.RateLimitAction;
import play.mvc.With;

import java.lang.annotation.*;

@With(RateLimitAction.class)
@Target({ElementType.TYPE, ElementType.METHOD})
@Retention(RetentionPolicy.RUNTIME)
public @interface RateLimit {

  int capacity() default 5;

  double refillRate() default 1;
}
