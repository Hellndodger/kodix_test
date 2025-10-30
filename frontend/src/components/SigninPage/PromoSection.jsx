import React from 'react';

/**
 * PromoSection
 *
 * Small promotional block used on the sign-in page. Purely presentational.
 */
const PromoSection = () => {
  return (
    <div className="text-center">
      <div className="mb-6">
        <span className="text-3xl font-bold">Kodix</span>
        <span className="ml-2 text-xs border border-green-500 text-green-500 px-2 py-1 rounded">PRO</span>
      </div>
      <p className="text-gray-400 text-sm mb-8">
        Unlimited traffic, strategic<br />
        support, and AI-driven upsells
      </p>
      <button className="text-green-500 hover:text-green-400 font-semibold">
        Learn More
      </button>
    </div>
  );
};

export default PromoSection;