import React from "react";

/**
 * ArticleHeader
 *
 * Renders meta information for an article such as date and author.
 * Props:
 *  - centered: boolean to control layout
 */
export default function ArticleHeader({ centered = true }) {
  return (
    <div className={`mb-1.5 ${centered ? 'text-center' : ''}`}>
      <h1 className="text-xl lg:text-2xl font-bold text-black mb-1 leading-tight">
        Global Climate Summit<br />Urges Immediate Action
      </h1>
      <p className="text-gray-600 text-[13px] lg:text-xs mb-1.5">
        Leaders from around the world gathered for a global climate summit, emphasizing the urgent need for coordinated action to address climate change.
      </p>
      <div className={`flex items-center space-x-1.5 text-[13px] text-gray-600 ${centered ? 'justify-center' : ''}`}>
        <span>WEDNESDAY 12, MARCH 2024</span>
        <span className="w-0.5 h-0.5 bg-gray-400 rounded-full"></span>
        <div className="flex items-center">
          <div className="w-3 h-3 bg-gray-300 rounded-full mr-1"></div>
          <span>John Doe</span>
        </div>
      </div>
    </div>
  );
}
