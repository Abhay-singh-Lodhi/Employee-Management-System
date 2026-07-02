import { Navigate } from 'react-router-dom';

type Props = {
  children: React.ReactNode;
};

function AdminRoute({ children }: Props) {
  const role = localStorage.getItem('role');

  if (role !== 'ADMIN') {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

export default AdminRoute;
