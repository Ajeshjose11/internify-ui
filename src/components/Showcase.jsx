import React from 'react';
import heroImg1 from '../assets/heroimg1.png';
import heroImg2 from '../assets/heroimg2.png';

const Showcase = () => {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 h-[300px] md:h-[450px]">
          <div className="md:col-span-8 overflow-hidden rounded-3xl shadow-xl">
            <img 
              src={heroImg1} 
              alt="Dashboard Showcase" 
              className="w-full h-full object-cover transition-transform hover:scale-105 duration-700"
            />
          </div>
          
          <div className="md:col-span-4 overflow-hidden rounded-3xl shadow-xl">
            <img 
              src={heroImg2} 
              alt="Learning Lifestyle" 
              className="w-full h-full object-cover transition-transform hover:scale-105 duration-700"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Showcase;
