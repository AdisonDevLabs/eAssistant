import React from 'react';

const LanguageToggle = ({ selectedLanguage, onSelect }) => {
  const languages = [
    { code: 'sw', name: '🇰🇪 Kiswahili' },
    { code: 'en', name: '🇬🇧 English' },
  ];

  return (
    <div className="my-6 flex justify-center gap-4">
      {languages.map((lang) => (
        <button
          key={lang.code}
          type="button"
          onClick={() => onSelect(lang.code)}
          className={`rounded-full px-6 py-2 text-lg font-medium transition-all ${
            selectedLanguage === lang.code
              ? 'bg-blue-600 text-white shadow-lg'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {lang.name}
        </button>
      ))}
    </div>
  );
};

export default LanguageToggle;