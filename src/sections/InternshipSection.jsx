import React, { useState, useEffect } from 'react';
import { fetchInternshipsAPI } from '../services/allAPIs';
import InternshipCard from '../components/InternshipCard';

const InternshipSection = ({ selectedDomainId }) => {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getInternships = async () => {
      if (!selectedDomainId) return;

      try {
        setLoading(true);
        setError(null);
        
        const streamId = selectedDomainId === 'all' ? '' : selectedDomainId;
        const result = await fetchInternshipsAPI(streamId);
        
        if (result && result.status >= 200 && result.status < 300) {
          const responseData = result.data;
          if (responseData.success) {
            setInternships(responseData.data);
          }
        } else {
          setError('Failed to load internships. API error.');
        }
      } catch (err) {
        setError('Failed to load internships. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    getInternships();
  }, [selectedDomainId]);

  if (!selectedDomainId) return null;

  if (loading) {
    return (
      <div className="py-20 text-center">
        <div className="animate-pulse flex flex-col items-center">
          <div className="h-2 w-32 bg-gray-100 rounded-full mb-3"></div>
          <p className="text-[10px] text-gray-400 font-medium">Fetching opportunities...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-20 text-center text-red-500 px-4">
        <p className="text-xs font-semibold">{error}</p>
      </div>
    );
  }

  if (internships.length === 0) {
    return (
      <div className="py-20 text-center px-4">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-50 mb-5 text-gray-300">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M12 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-base font-bold text-gray-900 mb-1">No internships available</h3>
        <p className="text-[10px] text-gray-400 max-w-xs mx-auto">
          We couldn't find any internships for this domain. Try selecting another.
        </p>
      </div>
    );
  }

  return (
    <section className="py-12 bg-gray-50/30">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold text-gray-900">
            Available <span className="text-blue-600">Opportunities</span>
          </h2>
          <span className="text-[10px] text-gray-400 font-bold bg-white px-3 py-1.5 rounded-lg border border-gray-100 shadow-sm uppercase tracking-widest">
            {internships.length} Results
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {internships.map(internship => (
            <InternshipCard key={internship._id} internship={internship} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default InternshipSection;
