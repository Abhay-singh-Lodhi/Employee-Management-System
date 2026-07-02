import { Navigate } from 'react-router-dom';

type Props = {
  children: React.ReactNode;
};

function EmployeeRoute({ children }: Props) {
  const role = localStorage.getItem('role');

  if (role !== 'EMPLOYEE') {
    return <Navigate to="/login" />;
  }

  return <>{children}</>;
}

export default EmployeeRoute;
