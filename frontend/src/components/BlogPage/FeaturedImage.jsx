import React from "react";

/**
 * FeaturedImage
 *
 * Visual placeholder / image component used at the top of an article. Purely presentational.
 */
export default function FeaturedImage() {
  return (
    <div className="relative mb-3">
      <div className="bg-gray-200 rounded-2xl h-[220px] md:h-[320px] lg:h-[380px] relative overflow-hidden">
        <div className="absolute bottom-3 left-3 bg-black bg-opacity-60 text-white text-xs px-2 py-1 rounded">
          Photo by Arsteh
        </div>
      </div>
    </div>
  );
}
