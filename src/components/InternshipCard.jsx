import React from 'react';
import { truncateText } from '../utils/helpers';

const InternshipCard = ({ internship }) => {
  const { title, description, durationInDays, pricing } = internship;
  
  return (
    <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col h-full group">
      <div className="mb-3">
        <span className="px-2 py-0.5 bg-green-50 text-green-600 text-[10px] font-bold uppercase tracking-wider rounded-md border border-green-100">
          Open Now
        </span>
      </div>
      
      <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
        {title}
      </h3>
      
      <p className="text-gray-400 text-xs mb-5 flex-grow leading-relaxed">
        {truncateText(description, 100)}
      </p>
      
      <div className="flex items-center justify-between pt-5 border-t border-gray-50">
        <div className="flex items-center text-gray-500">
          <svg className="w-3.5 h-3.5 mr-1.5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-xs font-semibold">{durationInDays} Days</span>
        </div>
        
        <div className="text-right">
          <span className="block text-[8px] text-gray-300 font-bold uppercase tracking-widest">Starting at</span>
          <span className="text-base font-extrabold text-blue-600">₹{pricing}</span>
        </div>
      </div>
    </div>
  );
};

export default InternshipCard;
