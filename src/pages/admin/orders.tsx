import { AdminLayout } from '../../components/AdminLayout';
import { OrdersManagement } from '../../components/OrdersManagement';

const AdminOrdersPage = () => {
  return (
    <AdminLayout>
      <OrdersManagement />
    </AdminLayout>
  );
};

export default AdminOrdersPage;