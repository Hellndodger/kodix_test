import React from 'react';

/**
 * InputField
 *
 * Generic labeled input used across the auth forms. Controlled via `value` and
 * `onChange`. Keeps presentational markup consistent.
 */
const InputField = ({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  className = ""
}) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent ${className}`}
      />
    </div>
  );
};

export default InputField;