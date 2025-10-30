import React from 'react';

/**
 * Button
 *
 * Small reusable Button component used by auth forms. Supports variants and
 * optional icon rendering.
 */
const Button = ({
  children,
  onClick,
  variant = "primary",
  type = "button",
  icon: Icon,
  className = ""
}) => {
  const baseStyles = "w-full font-semibold py-3 px-6 rounded-lg flex items-center justify-center transition-colors";
  
  const variants = {
    primary: "bg-green-500 hover:bg-green-600 text-white",
    ghost: "text-green-500 hover:text-green-600 bg-transparent"
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
      {Icon && <Icon className="ml-2" size={20} />}
    </button>
  );
};

export default Button;