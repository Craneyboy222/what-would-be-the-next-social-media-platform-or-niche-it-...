import React from 'react';
import { useQuery } from 'react-query';
import { getOrders } from '../../api';
import Layout from '../../components/Layout';
import Loading from '../../components/Loading';
import Error from '../../components/Error';
import OrderList from '../../components/OrderList';

const AdminOrdersManagement: React.FC = () => {
  const { data, error, isLoading } = useQuery('orders', getOrders);

  if (isLoading) return <Loading />;
  if (error) return <Error message="Failed to load orders." />;

  return (
    <Layout title="Admin - Orders Management">
      <OrderList orders={data} />
    </Layout>
  );
};

export default AdminOrdersManagement;