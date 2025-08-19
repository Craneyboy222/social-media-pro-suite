import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import Navbar from '../components/Navbar';
import ProductList from '../components/ProductList';
import LoadingSpinner from '../components/LoadingSpinner';

const ProductsPage: NextPage = () => {
  const { products, loading, error } = useSelector((state: RootState) => state.products);

  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>Products | Enterprise App</title>
        <meta name="description" content="Products available for purchase" />
      </Head>
      <Navbar />
      <main className="max-w-4xl mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Products</h1>
        {loading && <LoadingSpinner />}
        {error && <div role="alert" className="text-red-500">{error}</div>}
        {!loading && !error && <ProductList products={products} />}
      </main>
    </div>
  );
};

export default ProductsPage;
