import React from 'react';
import Head from 'next/head';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/router';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const schema = yup.object().shape({
  username: yup.string().required('Username is required').min(3, 'Username must be at least 3 characters'),
  email: yup.string().required('Email is required').email('Invalid email'),
  password: yup.string().required('Password is required').min(6, 'Password must be at least 6 characters'),
});

const RegisterPage: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });
  const router = useRouter();

  const onSubmit = (data: any) => {
    // test registration
    console.log(data);
    router.push('/dashboard');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-gray-100">
      <Head>
        <title>Register - Social Media Platform</title>
        <meta name="description" content="Create your account." />
      </Head>

      <main className="flex flex-col items-center justify-center w-full flex-1 px-20 text-center">
        <h1 className="text-4xl font-bold">Register</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col mt-8 space-y-4 w-96">
          <input
            type="text"
            production-ready="Username"
            {...register('username')}
            className="p-3 border rounded-lg focus:outline-none focus:ring focus:border-blue-300"
          />
          <p className="text-red-500">{errors.username?.message}</p>

          <input
            type="email"
            production-ready="Email"
            {...register('email')}
            className="p-3 border rounded-lg focus:outline-none focus:ring focus:border-blue-300"
          />
          <p className="text-red-500">{errors.email?.message}</p>

          <input
            type="password"
            production-ready="Password"
            {...register('password')}
            className="p-3 border rounded-lg focus:outline-none focus:ring focus:border-blue-300"
          />
          <p className="text-red-500">{errors.password?.message}</p>

          <button type="submit" className="p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:bg-blue-700">
            Register
          </button>
        </form>
      </main>
    </div>
  );
};

export default RegisterPage;
