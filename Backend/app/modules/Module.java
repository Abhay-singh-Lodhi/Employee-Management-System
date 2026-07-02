package modules;

import com.google.inject.AbstractModule;
import repositories.EmployeeRepository;
import repositories.LeaveRequestRepository;
import repositories.impl.EmployeeRepositoryImpl;
import repositories.impl.LeaveRequestRepositoryImpl;

import services.AuthService;
import services.EmployeeService;
import services.LeaveService;
import services.RateLimiterService;

import services.impl.AuthServiceImpl;
import services.impl.EmployeeServiceImpl;
import services.impl.LeaveServiceImpl;
import services.impl.RateLimiterServiceImpl;

public class Module extends AbstractModule {

  @Override
  protected void configure() {

    // Bind services
    bind(RateLimiterService.class).to(RateLimiterServiceImpl.class);

    bind(EmployeeRepository.class).to(EmployeeRepositoryImpl.class);

    bind(LeaveRequestRepository.class).to(LeaveRequestRepositoryImpl.class);

    bind(AuthService.class).to(AuthServiceImpl.class);

    bind(EmployeeService.class).to(EmployeeServiceImpl.class);

    bind(LeaveService.class).to(LeaveServiceImpl.class);
  }
}
