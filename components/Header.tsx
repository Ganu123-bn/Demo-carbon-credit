
import React from 'react';
import { LeafIcon, UserCircleIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <LeafIcon className="h-8 w-8 text-primary" />
            <h1 className="text-xl sm:text-2xl font-bold text-text-primary">
              EcoCredit Monitor
            </h1>
          </div>
          <div className="flex items-center space-x-2">
            <span className="hidden sm:inline font-medium text-text-secondary">Jane Doe</span>
            <UserCircleIcon className="h-8 w-8 text-gray-400" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
