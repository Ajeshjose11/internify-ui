import React from 'react';

const Hero = () => {
  return (
    <section className="py-12 text-center">
      <div className="max-w-4xl mx-auto px-4">
        <span className="inline-block px-3 py-1 mb-5 text-[11px] font-semibold text-gray-500 bg-gray-100 rounded-full border border-gray-200 uppercase tracking-wider">
          Aligned with <span className="text-blue-600 font-bold">FYUGP</span> norms.
        </span>
        
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 mb-5 leading-tight">
          BUILD YOUR <br />
          SKILL <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400">PORTFOLIO</span>
        </h1>
        
        <p className="text-base text-gray-500 mb-8 max-w-xl mx-auto leading-relaxed">
          Gain practical experience with real-world projects. Elevate your career with industry-standard internship.
        </p>
        
        <button className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold text-sm hover:bg-blue-700 transition-colors shadow-lg shadow-blue-100 group">
          Start Internship
          <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default Hero;
