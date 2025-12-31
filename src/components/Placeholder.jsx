import React from 'react';

const Placeholder = ({ height = '100px', width = '100%', text = 'Placeholder', className = '' }) => {
  return (
    <div 
      className={`bg-gray-200 animate-pulse rounded flex items-center justify-center text-gray-400 font-medium ${className}`}
      style={{ height, width }}
    >
      {text}
    </div>
  );
};

export default Placeholder;
