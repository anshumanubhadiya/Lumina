import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Gallery from './components/Gallery';
import About from './components/About';
import AIPlanner from './components/AIPlanner';
import Contact from './components/Contact';

const App: React.FC = () => {
  // Simple state-based routing for a smooth single-page application feel
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <>
            <Hero navigateToPlanner={() => setActiveTab('planner')} />
            <About />
            <Services />
            <Gallery />
          </>
        );
      case 'services':
        return <Services />;
      case 'gallery':
        return <Gallery />;
      case 'about':
        return <About />;
      case 'planner':
        return <AIPlanner />;
      default:
        return (
          <>
            <Hero navigateToPlanner={() => setActiveTab('planner')} />
            <About />
            <Services />
            <Gallery />
          </>
        );
    }
  };

  return (
    <div className="font-sans text-gray-800 bg-white min-h-screen flex flex-col">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-grow">
        {/* 
          We keep the Hero/Home stricture for 'home', 
          but effectively we are building a Single Page App where the Navbar 
          switches the main view area.
        */}
        {renderContent()}
      </main>

      <Contact />
    </div>
  );
};

export default App;