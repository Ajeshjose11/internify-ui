import React, { useState, useEffect } from 'react';
import { fetchDomainsAPI } from '../services/allAPIs';
import DomainCard from '../components/DomainCard';

const DomainSection = ({ onDomainSelect, selectedDomainId }) => {
  const [domains, setDomains] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getDomains = async () => {
      try {
        setLoading(true);
        const result = await fetchDomainsAPI();
        
        if (result && result.status >= 200 && result.status < 300) {
          const responseData = result.data;
          if (responseData.success) {
            const activeDomains = responseData.data.filter(d => d.isActive);
            const exploreAll = { _id: 'all', name: 'Explore All', isActive: true, courses: [] };
            setDomains([exploreAll, ...activeDomains]);
          }
        } else {
          setError('Failed to load domains. API returned an error.');
        }
      } catch (err) {
        setError('Failed to load domains. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    getDomains();
  }, []);

  if (loading) {
    return (
      <div className="py-20 text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-xs text-gray-400 font-medium">Loading domains...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-20 text-center text-red-500 px-4">
        <p className="text-sm font-semibold">{error}</p>
        <button onClick={() => window.location.reload()} className="mt-4 text-xs text-blue-600 font-bold hover:underline">
          Retry
        </button>
      </div>
    );
  }

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900 mb-2">
            Select Your <span className="text-blue-600">Domain!</span>
          </h2>
          <p className="text-xs text-gray-400 max-w-xl mx-auto">
            We'll curate the internship list based on your study field to find the perfect match.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {domains.map(domain => (
            <DomainCard 
              key={domain._id} 
              domain={domain} 
              isSelected={selectedDomainId === domain._id}
              onClick={() => onDomainSelect(domain._id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default DomainSection;
