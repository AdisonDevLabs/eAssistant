import React from 'react';
import ReactMarkdown from 'react-markdown';

// Let's create a better Skeleton Loader
const SkeletonLoader = () => (
  <div className="mt-6 animate-pulse space-y-4 rounded-lg bg-gray-100 p-6 shadow-inner">
    <div className="h-4 w-1/4 rounded bg-gray-300"></div>
    <div className="space-y-2">
      <div className="h-4 rounded bg-gray-300"></div>
      <div className="h-4 w-5/6 rounded bg-gray-300"></div>
      <div className="h-4 w-3/4 rounded bg-gray-300"></div>
    </div>
  </div>
);

const ResultDisplay = ({ translation, isLoading, isError }) => {
  let content;
  if (isLoading) {
    content = <SkeletonLoader />; // Use our new skeleton
  } else if (isError) {
    content = (
      <div className="mt-4 rounded-lg bg-red-100 p-4 text-center text-red-700">
        Error generating translation. Please try again.
      </div>
    );
  } else if (!translation) {
    content = (
      <div className="mt-4 text-center text-gray-500">
        Please select a service and language to see the simplified guide.
      </div>
    );
  } else {
    content = (
      <div
        className={`rounded-lg p-6 shadow-inner ${
          translation.cache === 'hit' ? 'bg-blue-50' : 'bg-green-50'
        }`}
      >
        <p className="mb-2 text-sm font-medium text-gray-500">
          Simplified Guide (Cache:{' '}
          <span
            className={
              translation.cache === 'hit' ? 'text-blue-600' : 'text-green-600'
            }
          >
            {translation.cache}
          </span>
          )
        </p>
        <div>
          <ReactMarkdown        >
            {translation.simplified_text}
          </ReactMarkdown>
        </div>
      </div>
    );
  };
  // Now, we wrap our 'content' in the new chatbox frame
  return (
    <div className="mt-4 overflow-hidden rounded-lg bg-white shadow-lg">
      {/* Title Bar */}
      <div className="border-b border-gray-200 bg-gray-50 p-4">
        <h3 className="font-semibold text-gray-700">
          {isLoading ? 'Generating...' : 'Guide'}
        </h3>
      </div>

      {/* Content Area (Scrollable) */}
      <div className="max-h-[60vh] overflow-y-auto p-6">
        {content}
      </div>
    </div>
  );
};

export default ResultDisplay;