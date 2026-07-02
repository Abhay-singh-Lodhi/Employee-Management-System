import Navbar from '../components/Navbar';
import EmployeeSidebar from '../components/EmployeeSidebar';

type Props = {
  children: React.ReactNode;
};

function EmployeeLayout({ children }: Props) {
  return (
    <>
      <Navbar />

      <EmployeeSidebar />

      <div
        style={{
          marginLeft: '230px',
          marginTop: '45px',
        }}
      >
        {children}
      </div>
    </>
  );
}

export default EmployeeLayout;
