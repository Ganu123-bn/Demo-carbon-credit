
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white mt-8">
      <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-text-secondary">
          &copy; {new Date().getFullYear()} EcoCredit Monitor. A Project Prototype.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
