import React from 'react';
import Head from 'next/head';

const ProfilePage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-gray-100">
      <Head>
        <title>Profile - Social Media Platform</title>
        <meta name="description" content="View and edit your profile." />
      </Head>

      <main className="flex flex-col items-center justify-center w-full flex-1 px-20 text-center">
        <h1 className="text-4xl font-bold">Your Profile</h1>

        <div className="mt-6 w-full max-w-md">
          <div className="bg-white shadow-md rounded-lg p-6">
            <h2 className="text-2xl font-bold">John Doe</h2>
            <p className="mt-2 text-gray-600">johndoe@example.com</p>
            <button className="mt-4 p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:bg-blue-700">
              Edit Profile
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProfilePage;
