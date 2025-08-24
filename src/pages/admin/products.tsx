import React from 'react';
import { useQuery } from 'react-query';
import { getProducts } from '../../api';
import Layout from '../../components/Layout';
import Loading from '../../components/Loading';
import Error from '../../components/Error';
import ProductList from '../../components/ProductList';

const AdminProductsManagement: React.FC = () => {
  const { data, error, isLoading } = useQuery('products', getProducts);

  if (isLoading) return <Loading />;
  if (error) return <Error message="Failed to load products." />;

  return (
    <Layout title="Admin - Products Management">
      <ProductList products={data} />
    </Layout>
  );
};

export default AdminProductsManagement;