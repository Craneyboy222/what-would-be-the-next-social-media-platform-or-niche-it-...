import React from 'react';
import { useRouter } from 'next/router';
import { useQuery } from 'react-query';
import { getOrderById } from '../../api';
import Layout from '../../components/Layout';
import Loading from '../../components/Loading';
import Error from '../../components/Error';
import OrderDetails from '../../components/OrderDetails';

const OrderDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;
  const { data, error, isLoading } = useQuery(['order', id], () => getOrderById(id), {
    enabled: !!id,
  });

  if (isLoading) return <Loading />;
  if (error) return <Error message="Failed to load order details." />;

  return (
    <Layout title="Order Details">
      <OrderDetails order={data} />
    </Layout>
  );
};

export default OrderDetailPage;