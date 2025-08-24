import React from 'react';
import { useQuery } from 'react-query';
import { getUsers } from '../../api';
import Layout from '../../components/Layout';
import Loading from '../../components/Loading';
import Error from '../../components/Error';
import UserList from '../../components/UserList';

const AdminUsersManagement: React.FC = () => {
  const { data, error, isLoading } = useQuery('users', getUsers);

  if (isLoading) return <Loading />;
  if (error) return <Error message="Failed to load users." />;

  return (
    <Layout title="Admin - Users Management">
      <UserList users={data} />
    </Layout>
  );
};

export default AdminUsersManagement;