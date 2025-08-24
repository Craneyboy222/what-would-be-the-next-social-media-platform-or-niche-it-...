import React from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';

const DashboardPage: React.FC = () => {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-gray-100">
      <Head>
        <title>Dashboard - Social Media Platform</title>
        <meta name="description" content="Your personalized dashboard." />
      </Head>

      <main className="flex flex-col items-center justify-center w-full flex-1 px-20 text-center">
        <h1 className="text-4xl font-bold">Welcome to Your Dashboard</h1>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 border rounded-lg hover:shadow-md">
            <h3 className="text-2xl font-bold">Profile &rarr;</h3>
            <p className="mt-4">Manage your profile and settings.</p>
          </div>
          <div className="p-6 border rounded-lg hover:shadow-md" onClick={() => router.push('/profile')}>
            <h3 className="text-2xl font-bold">Content Feed &rarr;</h3>
            <p className="mt-4">Explore the latest content from your network.</p>
          </div>
          <div className="p-6 border rounded-lg hover:shadow-md">
            <h3 className="text-2xl font-bold">Analytics &rarr;</h3>
            <p className="mt-4">View your personal analytics dashboard.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
