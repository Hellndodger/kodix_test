import React from "react";

/**
 * ShareButtons
 *
 * Small presentation component that renders social/share buttons.
 * Props:
 *  - centered: boolean (true) to center the controls
 */
export default function ShareButtons({ centered = true }) {
  return (
    <div className={`flex items-center space-x-1.5 mb-2 ${centered ? 'justify-center' : ''}`}>
      <span className="text-[13px] text-gray-700">Share to:</span>

      {[
        { color: "bg-blue-600", hover: "hover:bg-blue-700", icon: facebookIcon() },
        { color: "bg-black", hover: "hover:bg-gray-800", icon: xIcon() },
        { color: "bg-red-600", hover: "hover:bg-red-700", icon: youtubeIcon() },
      ].map((btn, i) => (
        <button
          key={i}
          className={`w-6 h-6 rounded-full flex items-center justify-center ${btn.color} ${btn.hover}`}
        >
          {btn.icon}
        </button>
      ))}
    </div>
  );
}

function facebookIcon() {
  return (
    <svg className="w-2.5 h-10.5 text-white" fill="currentColor" viewBox="0 0 24 24">
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.563V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  );
}

function xIcon() {
  return (
    <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function youtubeIcon() {
  return (
    <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 24 24">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}
