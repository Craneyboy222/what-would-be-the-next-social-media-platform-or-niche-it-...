import React from 'react';
import { useQuery } from 'react-query';
import { getAnalytics } from '../../api';
import Layout from '../../components/Layout';
import Loading from '../../components/Loading';
import Error from '../../components/Error';
import AnalyticsDashboard from '../../components/AnalyticsDashboard';

const AdminAnalytics: React.FC = () => {
  const { data, error, isLoading } = useQuery('analytics', getAnalytics);

  if (isLoading) return <Loading />;
  if (error) return <Error message="Failed to load analytics." />;

  return (
    <Layout title="Admin - Analytics">
      <AnalyticsDashboard data={data} />
    </Layout>
  );
};

export default AdminAnalytics;