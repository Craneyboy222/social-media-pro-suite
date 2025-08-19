import React from 'react';
import { NavLink } from 'react-router-dom';

interface MenuItem {
  path: string;
  label: string;
}

interface MenuProps {
  items: MenuItem[];
}

const Menu: React.FC<MenuProps> = ({ items }) => {
  return (
    <nav aria-label="Main Menu" className="bg-gray-800 text-white">
      <ul className="flex space-x-4 p-4">
        {items.map((item, index) => (
          <li key={index}>
            <NavLink
              to={item.path}
              className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-700"
              activeClassName="bg-gray-900"
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Menu;
