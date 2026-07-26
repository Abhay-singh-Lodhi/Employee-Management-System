package services;

import io.ebean.DB;
import io.ebean.Transaction;
import models.Employee;
import models.LeaveRequest;
import models.Role;
import org.junit.Test;
import play.Application;
import play.inject.guice.GuiceApplicationBuilder;
import play.test.WithApplication;

import java.time.LocalDate;

import static org.junit.Assert.*;

public class TransactionalTest extends WithApplication {

    @Override
    protected Application provideApplication() {
        return new GuiceApplicationBuilder().build();
    }

    @Test
    public void testTransactionRollbackOnException() {
        String testEmail = "rollback.test@example.com";

        // Clean up pre-existing record if any
        Employee existing = Employee.find.query().where().eq("email", testEmail).findOne();
        if (existing != null) {
            existing.delete();
        }

        // Run a transaction that fails midway
        try (Transaction transaction = DB.beginTransaction()) {
            Employee emp = new Employee();
            emp.setName("Rollback Test User");
            emp.setEmail(testEmail);
            emp.setPhone("1234567890");
            emp.setDepartment("QA");
            emp.setRole(Role.EMPLOYEE);
            emp.setSalary(50000.0);
            emp.setStatus("ACTIVE");
            emp.setJoining_date(LocalDate.now());
            emp.setPassword("hashedpass");
            emp.save();

            // Simulate an intentional unexpected exception BEFORE transaction.commit()
            if (true) {
                throw new RuntimeException("Simulated runtime error forcing transaction rollback");
            }

            transaction.commit();
        } catch (Exception e) {
            // Expected exception catch block
        }

        // Verify that the record was NOT saved due to transaction rollback
        Employee afterRollback = Employee.find.query().where().eq("email", testEmail).findOne();
        assertNull("Employee record must not exist after transaction rollback", afterRollback);
    }

    @Test
    public void testAtomicCommitAndStatusTransition() {
        String testEmail = "atomic.test@example.com";

        // Clean up pre-existing record
        Employee existing = Employee.find.query().where().eq("email", testEmail).findOne();
        if (existing != null) {
            existing.delete();
        }

        Long leaveId;

        // 1. Transactionally create Employee and Leave Request
        try (Transaction transaction = DB.beginTransaction()) {
            Employee emp = new Employee();
            emp.setName("Atomic Test User");
            emp.setEmail(testEmail);
            emp.setPhone("0987654321");
            emp.setDepartment("Engineering");
            emp.setRole(Role.EMPLOYEE);
            emp.setSalary(70000.0);
            emp.setStatus("ACTIVE");
            emp.setJoining_date(LocalDate.now());
            emp.setPassword("hashedpass");
            emp.save();

            LeaveRequest leave = new LeaveRequest();
            leave.setEmployee(emp);
            leave.setStartDate(LocalDate.now());
            leave.setEndDate(LocalDate.now().plusDays(3));
            leave.setReason("Vacation");
            leave.setStatus("PENDING");
            leave.setAppliedOn(LocalDate.now());
            leave.save();

            leaveId = leave.getId();
            transaction.commit();
        }

        assertNotNull("Leave request ID must be generated", leaveId);

        // Verify initial status is PENDING
        LeaveRequest fetchedLeave = LeaveRequest.find.byId(leaveId);
        assertNotNull(fetchedLeave);
        assertEquals("PENDING", fetchedLeave.getStatus());

        // 2. Transactionally update leave status to APPROVED
        try (Transaction transaction = DB.beginTransaction()) {
            LeaveRequest leaveToUpdate = LeaveRequest.find.byId(leaveId);
            assertNotNull(leaveToUpdate);
            leaveToUpdate.setStatus("APPROVED");
            leaveToUpdate.update();
            transaction.commit();
        }

        // Verify updated status is APPROVED
        LeaveRequest updatedLeave = LeaveRequest.find.byId(leaveId);
        assertNotNull(updatedLeave);
        assertEquals("APPROVED", updatedLeave.getStatus());

        // Cleanup test data
        try (Transaction transaction = DB.beginTransaction()) {
            LeaveRequest leaveToDelete = LeaveRequest.find.byId(leaveId);
            if (leaveToDelete != null) leaveToDelete.delete();
            Employee empToDelete = Employee.find.query().where().eq("email", testEmail).findOne();
            if (empToDelete != null) empToDelete.delete();
            transaction.commit();
        }
    }
}
