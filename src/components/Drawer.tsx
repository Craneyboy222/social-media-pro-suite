import React, { useState } from 'react';
import { Transition } from '@headlessui/react';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const Drawer: React.FC<DrawerProps> = ({ isOpen, onClose, children }) => {
  return (
    <Transition show={isOpen} enter="transition ease-in-out duration-300" enterFrom="transform translate-x-full" enterTo="transform translate-x-0" leave="transition ease-in-out duration-300" leaveFrom="transform translate-x-0" leaveTo="transform translate-x-full">
      <div className="fixed inset-0 flex justify-end">
        <div className="w-80 bg-white shadow-lg p-4">
          <button onClick={onClose} aria-label="Close drawer" className="text-gray-600 hover:text-gray-800 focus:outline-none focus:ring">Close</button>
          {children}
        </div>
        <div className="fixed inset-0" aria-hidden="true" onClick={onClose}></div>
      </div>
    </Transition>
  );
};

export default Drawer;
