package dto;

import java.time.LocalDate;

public class LeaveResponseDTO {

  public Long id;

  public String employeeName;

  public LocalDate startDate;

  public LocalDate endDate;

  public String reason;

  public String status;

  public LocalDate appliedOn;
}
