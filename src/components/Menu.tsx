import React from 'react';
import { Link } from 'react-router-dom';

interface MenuProps {
  items: { label: string; path: string }[];
}

const Menu: React.FC<MenuProps> = ({ items }) => {
  return (
    <nav aria-label="Main menu">
      <ul className="flex space-x-4">
        {items.map((item, index) => (
          <li key={index}>
            <Link to={item.path} className="hover:underline text-gray-700">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Menu;
