import type { Employee } from './Employee';
import type { LeaveRequest } from './LeaveRequest';

export interface EmployeeDetails {
  employee: Employee;

  leaveRequests: LeaveRequest[];
}
