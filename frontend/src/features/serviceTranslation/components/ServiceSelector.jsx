import React from 'react';

import {
  FileText,
  Contact,
  Car,
  Landmark,
  ShieldAlert,
  BriefcaseBusiness,
  Baby,
  HeartPulse,
  Banknote,
  Scale,
} from 'lucide-react';

// A helper object to map service names to icons
// This is much cleaner than a giant if/else block
const iconMap = {
  'Passport Application': <Contact className="h-10 w-10 text-blue-500" />,
  "Driver's License Renewal": <Car className="h-10 w-10 text-green-500" />,
  'KRA PIN Application': <Landmark className="h-10 w-10 text-red-500" />,
  'Police Clearance Certificate': (
    <ShieldAlert className="h-10 w-10 text-yellow-500" />
  ),
  'Business Name Registration': (
    <BriefcaseBusiness className="h-10 w-10 text-purple-500" />
  ),
  'Birth Certificate Application': (
    <Baby className="h-10 w-10 text-pink-500" />
  ),
  'NSSF Statement': <Banknote className="h-10 w-10 text-indigo-500" />,
  'NHIF Registration': <HeartPulse className="h-10 w-10 text-rose-500" />,
  'Land Rates Payment': <Scale className="h-10 w-10 text-gray-500" />,
  'Marriage Certificate': <FileText className="h-10 w-10 text-teal-500" />,
};


const ServiceSelector = ({ services, onSelect, isLoading, isError }) => {
  if (isLoading) {
    return <div className="text-center">Loading services...</div>;
  }

  if (isError) {
    return (
      <div className="text-center text-red-500">
        Error loading services. Please refresh.
      </div>
    );
  }

  return (
<div className="grid grid-cols-2 gap-4 md:grid-cols-3">
      {services?.map((service) => (
        <button
          key={service.id}
          type="button" // Make sure this is here!
          onClick={() => onSelect(service.id)}
          className="flex flex-col items-center justify-center gap-3 rounded-lg bg-white p-6 text-center shadow-md transition-all hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {/* ... (icon and text remain the same) */}
          {iconMap[service.service_name] || (
            <FileText className="h-10 w-10 text-gray-500" />
          )}
          <span className="text-lg font-semibold text-gray-800">
            {service.service_name}
          </span>
        </button>
      ))}
    </div>
  );
};

export default ServiceSelector;