import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import Navbar from '../components/Navbar';
import UserProfile from '../components/UserProfile';
import LoadingSpinner from '../components/LoadingSpinner';

const ProfilePage: NextPage = () => {
  const { user, loading, error } = useSelector((state: RootState) => state.user);

  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>Profile | Enterprise App</title>
        <meta name="description" content="User profile page" />
      </Head>
      <Navbar />
      <main className="max-w-4xl mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Profile</h1>
        {loading && <LoadingSpinner />}
        {error && <div role="alert" className="text-red-500">{error}</div>}
        {!loading && !error && <UserProfile user={user} />}
      </main>
    </div>
  );
};

export default ProfilePage;
