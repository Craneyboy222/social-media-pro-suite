import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import PostFeed from '../components/PostFeed';
import Navbar from '../components/Navbar';
import LoadingSpinner from '../components/LoadingSpinner';

const HomePage: NextPage = () => {
  const { posts, loading, error } = useSelector((state: RootState) => state.posts);

  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>Home | Enterprise App</title>
        <meta name="description" content="Home page of the enterprise application" />
      </Head>
      <Navbar />
      <main className="max-w-4xl mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Welcome to the Enterprise App</h1>
        {loading && <LoadingSpinner />}
        {error && <div role="alert" className="text-red-500">{error}</div>}
        {!loading && !error && <PostFeed posts={posts} />}
      </main>
    </div>
  );
};

export default HomePage;
