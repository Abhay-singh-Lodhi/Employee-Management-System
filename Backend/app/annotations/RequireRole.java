package annotations;

import actions.RoleAction;
import play.mvc.With;

import java.lang.annotation.*;

@Retention(RetentionPolicy.RUNTIME)
@Target({ElementType.METHOD})
@With(RoleAction.class)
public @interface RequireRole {
  String value();
}
