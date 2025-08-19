import { AdminLayout } from '../../components/AdminLayout';
import { ProductsManagement } from '../../components/ProductsManagement';

const AdminProductsPage = () => {
  return (
    <AdminLayout>
      <ProductsManagement />
    </AdminLayout>
  );
};

export default AdminProductsPage;