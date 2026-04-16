import React, { useState } from 'react';
import Hero from '../components/Hero';
import Showcase from '../components/Showcase';
import DomainSection from '../sections/DomainSection';
import InternshipSection from '../sections/InternshipSection';

const Home = () => {
  const [selectedDomainId, setSelectedDomainId] = useState('');

  const handleDomainSelect = (id) => {
    setSelectedDomainId(id);
    setTimeout(() => {
      window.scrollTo({
        top: document.getElementById('internships-list')?.offsetTop - 100,
        behavior: 'smooth'
      });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-white">
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center">
            <span className="text-xl font-extrabold text-gray-900 tracking-tight">Internify<span className="text-gray-600">.</span></span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors">Internships</a>
            <a href="#" className="text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors">About us</a>
            <button className="px-5 py-2.5 bg-blue-600 text-white rounded-lg font-semibold text-sm hover:bg-blue-700 transition-colors">Login</button>
          </div>
        </div>
      </nav>

      <main>
        <Hero />
        <Showcase />
        
        <div id="domain-selection">
          <DomainSection 
            onDomainSelect={handleDomainSelect} 
            selectedDomainId={selectedDomainId} 
          />
        </div>

        <div id="internships-list">
          <InternshipSection selectedDomainId={selectedDomainId} />
        </div>
      </main>

      <footer className="py-12 border-t border-gray-100 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Internify. All rights reserved. Built for future professionals.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
