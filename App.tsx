
import React from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-background min-h-screen font-sans text-text-primary flex flex-col">
      <Header />
      <main className="flex-grow p-4 sm:p-6 lg:p-8">
        <Dashboard />
      </main>
      <Footer />
    </div>
  );
};

export default App;
