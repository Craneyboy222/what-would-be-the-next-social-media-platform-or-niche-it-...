import React from 'react';
import Head from 'next/head';

const OrdersPage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-gray-100">
      <Head>
        <title>Orders - Social Media Platform</title>
        <meta name="description" content="View your orders." />
      </Head>

      <main className="flex flex-col items-center justify-center w-full flex-1 px-20 text-center">
        <h1 className="text-4xl font-bold">Your Orders</h1>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 border rounded-lg hover:shadow-md">
            <h3 className="text-2xl font-bold">Order #1</h3>
            <p className="mt-4">Details of order 1.</p>
          </div>
          <div className="p-6 border rounded-lg hover:shadow-md">
            <h3 className="text-2xl font-bold">Order #2</h3>
            <p className="mt-4">Details of order 2.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default OrdersPage;
