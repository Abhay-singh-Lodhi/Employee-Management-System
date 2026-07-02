import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import EmployeeDashboard from './pages/EmployeeDashboard';
import Employees from './pages/Employees.tsx';
import AddEmployee from './pages/AddEmployee.tsx';
import EditEmployee from './pages/EditEmployee.tsx';
import Leaves from './pages/Leaves.tsx';
import EmployeeDetailsPage from './pages/EmployeeDetailsPage.tsx';
import ApplyLeave from './pages/ApplyLeave.tsx';
import AdminRoute from './routes/AdminRoute.tsx';
import EmployeeRoute from './routes/EmployeeRoute.tsx';
import PageNotFound from './pages/PageNotFound.tsx';
import EditPassPage from './pages/EditPassPage.tsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/admin/dashboard"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />
        <Route
          path="/employees"
          element={
            <AdminRoute>
              <Employees />
            </AdminRoute>
          }
        />
        <Route
          path="/employees/add"
          element={
            <AdminRoute>
              <AddEmployee />
            </AdminRoute>
          }
        />
        <Route
          path="/employees/edit/:id"
          element={
            <AdminRoute>
              <EditEmployee />
            </AdminRoute>
          }
        />
        <Route
          path="/leaves"
          element={
            <AdminRoute>
              <Leaves />
            </AdminRoute>
          }
        />
        <Route
          path="/employees/:id"
          element={
            <AdminRoute>
              <EmployeeDetailsPage />
            </AdminRoute>
          }
        />
        <Route
          path="/employee/dashboard"
          element={
            <EmployeeRoute>
              <EmployeeDashboard />
            </EmployeeRoute>
          }
        />
        <Route
          path="/employee/apply-leave"
          element={
            <EmployeeRoute>
              <ApplyLeave />
            </EmployeeRoute>
          }
        />
        <Route path="*" element={<PageNotFound />} />
        <Route
          path="/employee/editpass"
          element={
            <EmployeeRoute>
              <EditPassPage />
            </EmployeeRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
