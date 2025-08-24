import React from 'react';
import { useQuery } from 'react-query';
import { getCategories } from '../api';
import Layout from '../components/Layout';
import Loading from '../components/Loading';
import Error from '../components/Error';
import CategoryList from '../components/CategoryList';

const CategoriesPage: React.FC = () => {
  const { data, error, isLoading } = useQuery('categories', getCategories);

  if (isLoading) return <Loading />;
  if (error) return <Error message="Failed to load categories." />;

  return (
    <Layout title="Categories">
      <CategoryList categories={data} />
    </Layout>
  );
};

export default CategoriesPage;