import React from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';

const ProductDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-gray-100">
      <Head>
        <title>Product Detail - Social Media Platform</title>
        <meta name="description" content={`Details of product ${id}`} />
      </Head>

      <main className="flex flex-col items-center justify-center w-full flex-1 px-20 text-center">
        <h1 className="text-4xl font-bold">Product Detail</h1>

        <div className="mt-6 w-full max-w-md">
          <div className="bg-white shadow-md rounded-lg p-6">
            <h2 className="text-2xl font-bold">Product {id}</h2>
            <p className="mt-2 text-gray-600">Details of product {id} will be displayed here.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductDetailPage;
