import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import Navbar from '../../components/Navbar';
import ProductDetail from '../../components/ProductDetail';
import LoadingSpinner from '../../components/LoadingSpinner';

const ProductDetailPage: NextPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const { product, loading, error } = useSelector((state: RootState) => state.product);

  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>Product Detail | Enterprise App</title>
        <meta name="description" content="Detailed information about a product" />
      </Head>
      <Navbar />
      <main className="max-w-4xl mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Product Detail</h1>
        {loading && <LoadingSpinner />}
        {error && <div role="alert" className="text-red-500">{error}</div>}
        {!loading && !error && <ProductDetail product={product} />}
      </main>
    </div>
  );
};

export default ProductDetailPage;
