import { useEffect, useState } from 'react';
import axios from 'axios';
import { Spinner } from '../components/Spinner';
import { ErrorAlert } from '../components/ErrorAlert';
import { CategoryList } from '../components/CategoryList';
import { Header } from '../components/Header';

const CategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/categories')
      .then(response => {
        setCategories(response.data);
        setLoading(false);
      })
      .catch(error => {
        setError(error);
        setLoading(false);
      });
  }, []);

  if (loading) return <Spinner />;
  if (error) return <ErrorAlert message="Failed to load categories." />;

  return (
    <div>
      <Header />
      <main className="p-4">
        <CategoryList categories={categories} />
      </main>
    </div>
  );
};

export default CategoriesPage;