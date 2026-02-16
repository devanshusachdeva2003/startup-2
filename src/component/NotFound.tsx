import React from 'react';

function Not () {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-800 text-white">
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-4">404</h1>
        <p className="text-xl">Oops! The page you're looking for doesn't exist.</p>
        <a
          href="/"
          className="mt-4 inline-block px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700"
        >
          Go Back Home
        </a>
      </div>
    </div>
  );
};

export default Not;
