import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import Navbar from '../components/Navbar';
import OrderList from '../components/OrderList';
import LoadingSpinner from '../components/LoadingSpinner';

const OrdersPage: NextPage = () => {
  const { orders, loading, error } = useSelector((state: RootState) => state.orders);

  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>Orders | Enterprise App</title>
        <meta name="description" content="Your orders list" />
      </Head>
      <Navbar />
      <main className="max-w-4xl mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Orders</h1>
        {loading && <LoadingSpinner />}
        {error && <div role="alert" className="text-red-500">{error}</div>}
        {!loading && !error && <OrderList orders={orders} />}
      </main>
    </div>
  );
};

export default OrdersPage;
