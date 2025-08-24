import React from 'react';
import Navigation from './Navigation';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800 text-white p-4">
      <h1 className="text-2xl">Enterprise App</h1>
      <Navigation />
    </header>
  );
};

export default Header;