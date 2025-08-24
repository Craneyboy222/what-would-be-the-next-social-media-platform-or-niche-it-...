import React from 'react';
import { useRouter } from 'next/router';
import { useQuery } from 'react-query';
import { getCategoryById } from '../../api';
import Layout from '../../components/Layout';
import Loading from '../../components/Loading';
import Error from '../../components/Error';
import CategoryDetail from '../../components/CategoryDetail';

const CategoryDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;
  const { data, error, isLoading } = useQuery(['category', id], () => getCategoryById(id), {
    enabled: !!id,
  });

  if (isLoading) return <Loading />;
  if (error) return <Error message="Failed to load category details." />;

  return (
    <Layout title="Category Details">
      <CategoryDetail category={data} />
    </Layout>
  );
};

export default CategoryDetailPage;