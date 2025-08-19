import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import Navbar from '../components/Navbar';
import AnalyticsChart from '../components/AnalyticsChart';
import LoadingSpinner from '../components/LoadingSpinner';

const DashboardPage: NextPage = () => {
  const { analytics, loading, error } = useSelector((state: RootState) => state.analytics);

  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>Dashboard | Enterprise App</title>
        <meta name="description" content="User dashboard with analytics" />
      </Head>
      <Navbar />
      <main className="max-w-4xl mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
        {loading && <LoadingSpinner />}
        {error && <div role="alert" className="text-red-500">{error}</div>}
        {!loading && !error && <AnalyticsChart data={analytics} />}
      </main>
    </div>
  );
};

export default DashboardPage;
