import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';
import { useForm } from 'react-hook-form';
import Link from 'next/link';

interface RegisterFormInputs {
  username: string;
  email: string;
  password: string;
}

const RegisterPage: NextPage = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterFormInputs>();

  const onSubmit = (data: RegisterFormInputs) => {
    console.log(data);
    // Handle registration logic
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <Head>
        <title>Register | Enterprise App</title>
        <meta name="description" content="Registration page of the enterprise application" />
      </Head>
      <div className="bg-white p-8 shadow-md rounded-lg">
        <h1 className="text-2xl font-bold mb-6">Register</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-4">
            <label htmlFor="username" className="block text-sm font-medium text-gray-700">Username</label>
            <input
              id="username"
              type="text"
              {...register('username', { required: 'Username is required' })}
              className="mt-1 p-2 w-full border border-gray-300 rounded-md"
            />
            {errors.username && <span className="text-red-500 text-sm">{errors.username.message}</span>}
          </div>
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
            <input
              id="email"
              type="email"
              {...register('email', { required: 'Email is required' })}
              className="mt-1 p-2 w-full border border-gray-300 rounded-md"
            />
            {errors.email && <span className="text-red-500 text-sm">{errors.email.message}</span>}
          </div>
          <div className="mb-6">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
            <input
              id="password"
              type="password"
              {...register('password', { required: 'Password is required' })}
              className="mt-1 p-2 w-full border border-gray-300 rounded-md"
            />
            {errors.password && <span className="text-red-500 text-sm">{errors.password.message}</span>}
          </div>
          <button type="submit" className="w-full bg-green-500 text-white p-2 rounded-md">Register</button>
          <div className="mt-4 text-center">
            <Link href="/login"><a className="text-blue-500">Already have an account? Log In</a></Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
