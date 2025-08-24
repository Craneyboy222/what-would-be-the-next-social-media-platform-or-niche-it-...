import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar: React.FC = () => {
  return (
    <aside className="bg-gray-100 w-64 p-4">
      <ul>
        <li><Link to="/dashboard" className="block py-2">Dashboard</Link></li>
        <li><Link to="/messages" className="block py-2">Messages</Link></li>
        <li><Link to="/events" className="block py-2">Events</Link></li>
      </ul>
    </aside>
  );
};

export default Sidebar;