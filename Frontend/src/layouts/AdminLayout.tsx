import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

type Props = {
  children: React.ReactNode;
};

function AdminLayout({ children }: Props) {
  return (
    <>
      <Navbar />

      <div className="d-flex">
        <Sidebar />

        <div
          className="p-4"
          style={{
            marginLeft: '210px',
            width: '100%',
          }}
        >
          {children}
        </div>
      </div>
    </>
  );
}

export default AdminLayout;
