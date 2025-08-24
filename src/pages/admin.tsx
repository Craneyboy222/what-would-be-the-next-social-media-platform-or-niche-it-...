import React from 'react';
import Layout from '../components/Layout';
import AdminMenu from '../components/AdminMenu';

const AdminDashboard: React.FC = () => {
  return (
    <Layout title="Admin Dashboard">
      <AdminMenu />
      <div className="p-4">
        <h1 className="text-2xl font-bold">Welcome to the Admin Dashboard</h1>
        <p>Use the menu to manage users, products, orders, and view analytics.</p>
      </div>
    </Layout>
  );
};

export default AdminDashboard;