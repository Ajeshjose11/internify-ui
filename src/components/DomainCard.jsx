import React from 'react';

const DomainCard = ({ domain, isSelected, onClick }) => {
  const { name, courses = [] } = domain;
  
  return (
    <div 
      onClick={onClick}
      className={`relative flex flex-col p-5 rounded-2xl border transition-all cursor-pointer h-full
        ${isSelected 
          ? 'bg-blue-600 border-blue-600 text-white shadow-lg scale-[1.01]' 
          : 'bg-white border-gray-100 text-gray-900 shadow-sm hover:shadow-md'
        }`}
    >
      <div className="mb-3">
        <span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md 
          ${isSelected ? 'bg-blue-500 text-white' : 'bg-blue-50 text-blue-600'}`}>
          {name === 'Explore All' ? 'Recommended' : 'Popular'}
        </span>
      </div>

      <h3 className={`text-lg font-bold mb-2 ${isSelected ? 'text-white' : 'text-gray-900'}`}>
        {name}
      </h3>
      
      <p className={`text-xs mb-5 flex-grow ${isSelected ? 'text-blue-50' : 'text-gray-400'}`}>
        {name === 'Explore All' 
          ? 'Explore all internships across all domains to find the perfect fit for you.' 
          : `Looking for opportunities in ${name}? Check out our latest openings.`}
      </p>

      {!isSelected && courses.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-5">
          {courses.slice(0, 4).map(course => (
            <span key={course._id} className="px-2 py-0.5 bg-gray-50 text-gray-500 text-[9px] rounded-md border border-gray-100">
              {course.name}
            </span>
          ))}
          {courses.length > 4 && (
            <span className="text-[9px] text-gray-300 self-center">+{courses.length - 4}</span>
          )}
        </div>
      )}

      <div className={`mt-auto inline-flex items-center justify-center w-full py-2 rounded-xl font-bold text-xs transition-colors
        ${isSelected 
          ? 'bg-white text-blue-600 hover:bg-gray-50' 
          : 'bg-blue-50 text-blue-600 hover:bg-blue-100'
        }`}
      >
        Continue
        <svg className="w-3 h-3 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </div>
    </div>
  );
};

export default DomainCard;
