
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import AIChatbot from './components/AIChatbot';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'courses':
        return (
          <div className="p-8 text-center text-slate-500">
            <h2 className="text-2xl font-bold text-slate-900">My Courses</h2>
            <p className="mt-2">Module is under maintenance. Please use the dashboard for active course summary.</p>
          </div>
        );
      default:
        return (
          <div className="p-8 text-center text-slate-500">
            <h2 className="text-2xl font-bold text-slate-900">Upcoming Feature</h2>
            <p className="mt-2">This section is being updated by the ZIT IT Department.</p>
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-y-auto p-8 max-w-7xl mx-auto w-full">
          {renderContent()}
        </main>
      </div>

      <AIChatbot />
    </div>
  );
};

export default App;
