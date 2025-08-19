import { AdminLayout } from '../components/AdminLayout';
import { AdminDashboard } from '../components/AdminDashboard';

const AdminPage = () => {
  return (
    <AdminLayout>
      <AdminDashboard />
    </AdminLayout>
  );
};

export default AdminPage;