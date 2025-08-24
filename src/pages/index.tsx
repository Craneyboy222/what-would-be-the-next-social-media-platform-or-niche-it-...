import React from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';

const HomePage: React.FC = () => {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-gray-100">
      <Head>
        <title>Home - Social Media Platform</title>
        <meta name="description" content="Welcome to our social media platform." />
      </Head>

      <main className="flex flex-col items-center justify-center w-full flex-1 px-20 text-center">
        <h1 className="text-6xl font-bold">
          Welcome to <a className="text-blue-600" href="#">Social Media Platform!</a>
        </h1>

        <p className="mt-3 text-2xl">
          Get started by logging in or signing up
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-around max-w-4xl sm:w-full">
          <button className="p-6 mt-6 text-left border w-96 rounded-xl hover:text-blue-600 focus:text-blue-600" onClick={() => router.push('/login')}>
            <h3 className="text-2xl font-bold">Login &rarr;</h3>
            <p className="mt-4 text-xl">
              Access your personalized dashboard and stay connected.
            </p>
          </button>

          <button className="p-6 mt-6 text-left border w-96 rounded-xl hover:text-blue-600 focus:text-blue-600" onClick={() => router.push('/register')}>
            <h3 className="text-2xl font-bold">Sign Up &rarr;</h3>
            <p className="mt-4 text-xl">
              Join our community today and enjoy exclusive features.
            </p>
          </button>
        </div>
      </main>

      <footer className="flex items-center justify-center w-full h-24 border-t">
        <a
          className="flex items-center justify-center"
          href="https://example.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          Powered by <span className="text-blue-600">Social Media Platform</span>
        </a>
      </footer>
    </div>
  );
};

export default HomePage;
