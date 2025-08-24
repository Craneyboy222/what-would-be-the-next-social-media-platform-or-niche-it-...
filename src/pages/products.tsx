import React from 'react';
import Head from 'next/head';

const ProductsPage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-gray-100">
      <Head>
        <title>Products - Social Media Platform</title>
        <meta name="description" content="Browse our products." />
      </Head>

      <main className="flex flex-col items-center justify-center w-full flex-1 px-20 text-center">
        <h1 className="text-4xl font-bold">Products</h1>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 border rounded-lg hover:shadow-md">
            <h3 className="text-2xl font-bold">Product 1 &rarr;</h3>
            <p className="mt-4">Description of product 1.</p>
          </div>
          <div className="p-6 border rounded-lg hover:shadow-md">
            <h3 className="text-2xl font-bold">Product 2 &rarr;</h3>
            <p className="mt-4">Description of product 2.</p>
          </div>
          <div className="p-6 border rounded-lg hover:shadow-md">
            <h3 className="text-2xl font-bold">Product 3 &rarr;</h3>
            <p className="mt-4">Description of product 3.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductsPage;
