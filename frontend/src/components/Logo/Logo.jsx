import React from 'react';
import kodixSvg from '../../assets/kodix.svg'; 

/**
 * Logo
 *
 * Small presentational component that renders the brand logo. Accepts:
 *  - className: additional wrapper classes
 *  - size: 'sm'|'default' to control rendered image size
 *  - variant: reserved for future variants (currently 'image')
 *  - onClick: optional click handler
 */
const Logo = ({ className = "", size = "default", variant = "image", onClick }) => {
  if (variant === "image") {
    return (
      <div className={`${className} ${onClick ? 'cursor-pointer hover:opacity-80 transition-opacity' : ''}`} onClick={onClick}>
        <img 
          src={kodixSvg} 
          alt="kodix" 
          className={size === "sm" ? "w-24 h-4" : "w-[154px] h-[27px]"} 
        />
      </div>
    );
  }
};

export default Logo;