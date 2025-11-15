import React, { useState } from 'react';
import { useServiceTranslation } from '../hooks/useServiceTranslation';
import ServiceSelector from '../components/ServiceSelector';
import LanguageToggle from '../components/LanguageToggle';
import ResultDisplay from '../components/ResultDisplay';

const MainPage = () => {
  // This is our component's local state
  const [selectedServiceId, setSelectedServiceId] = useState(null);
  const [selectedLanguage, setSelectedLanguage] = useState('sw');

  // This is our server state from our custom hook
  const {
    services,
    isServicesLoading,
    isServicesError,
    fetchTranslation,
    translation,
    isTranslationPending,
    isTranslationError,
  } = useServiceTranslation();

  // Handler to call when a service is selected
  const handleServiceSelect = (serviceId) => {
    setSelectedServiceId(serviceId);
    // Call the mutation function from our hook
    fetchTranslation({ serviceId, language: selectedLanguage });
  };

  // Handler to call when a language is selected
  const handleLanguageSelect = (language) => {
    setSelectedLanguage(language);
    if (selectedServiceId) {
      // Re-fetch translation if a service is already selected
      fetchTranslation({ serviceId: selectedServiceId, language });
    }
  };

  return (
    // Use a wider container for the 2-column layout
    <div className="mx-auto max-w-7xl px-4 py-8">
      {/* Header stays at the top, full width */}
      <h1 className="mb-4 text-center text-4xl font-bold text-gray-900">
        Huduma Msaidizi
      </h1>
      <p className="mb-10 text-center text-xl text-gray-600">
        Select a service to get a simple, step-by-step guide.
      </p>

      {/* --- New Two-Column Layout --- */}
      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-8">
        
        {/* --- Left Column (Services) --- */}
        <div className="md:col-span-5">
          <h2 className="text-2xl font-semibold text-gray-800">
            1. Choose a Service
          </h2>
          <div className="mt-4">
            <ServiceSelector
              services={services}
              isLoading={isServicesLoading}
              isError={isServicesError}
              onSelect={handleServiceSelect}
            />
          </div>
        </div>

        {/* --- Right Column (Chat + Language) --- */}
        <div className="md:col-span-3">
          {/* This makes the whole column stick as you scroll */}
          <div className="sticky top-8 flex flex-col gap-6">
            
            {/* 2. Language Toggle (Top Right) */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-800">
                2. Choose Language
              </h2>
              <div className="mt-4">
                <LanguageToggle
                  selectedLanguage={selectedLanguage}
                  onSelect={handleLanguageSelect}
                />
              </div>
            </div>

            {/* 3. Result Display "Chatbox" */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-800">
                3. Your Simplified Guide
              </h2>
              <ResultDisplay
                translation={translation}
                isLoading={isTranslationPending}
                isError={isTranslationError}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainPage;