package services;

import models.LeaveRequest;
import play.mvc.Http;

import java.util.List;

import com.fasterxml.jackson.databind.JsonNode;

public interface LeaveService {

  void applyLeave(JsonNode data, Http.Request request) throws Exception;

  List<LeaveRequest> getLeaves(String status);

  List<LeaveRequest> getLeaves(String status, int page, int pageSize);

  void approveLeave(Long id) throws Exception;

  void rejectLeave(Long id) throws Exception;
}
