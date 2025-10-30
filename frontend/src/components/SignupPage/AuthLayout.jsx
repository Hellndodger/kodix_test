import React from 'react';
import Logo from '../Logo/Logo';
import { Link } from 'react-router-dom';

const AuthLayout = ({ children, sideContent }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      {/* Logo: positioned above the card; reduce top value to move it slightly higher */}
      <div className="absolute top-6 left-1/2 transform -translate-x-1/2">
        <Link to="/" className="flex items-center justify-center">
          <Logo />
        </Link>
      </div>

      {/* Main Card */}
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-xl overflow-hidden flex">
        {/* Left Side - Form */}
        <div className="w-1/2 p-10 flex flex-col justify-center">
          {children}
        </div>

        {/* Right Side - Features */}
        <div className="w-1/2 bg-black text-white p-12 flex flex-col justify-center">
          {sideContent}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;