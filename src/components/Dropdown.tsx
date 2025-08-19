import React, { useState, useRef } from 'react';
import { useOnClickOutside } from '../hooks/useOnClickOutside';

interface DropdownProps {
  label: string;
  items: Array<{ label: string; onClick: () => void }>;
}

const Dropdown: React.FC<DropdownProps> = ({ label, items }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useOnClickOutside(dropdownRef, () => setIsOpen(false));

  return (
    <div ref={dropdownRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-md"
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        {label}
      </button>

      {isOpen && (
        <ul
          className="absolute left-0 mt-2 bg-white shadow-lg rounded-md overflow-hidden"
          role="menu"
        >
          {items.map((item, index) => (
            <li key={index} role="menuitem">
              <button
                onClick={() => {
                  item.onClick();
                  setIsOpen(false);
                }}
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900 w-full text-left"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dropdown;
