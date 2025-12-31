import React from 'react';

const Card = ({ title, children, footer, className = '' }) => {
  return (
    <div className={`bg-white shadow rounded-lg p-6 border border-gray-100 ${className}`}>
      {title && <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>}
      <div className="text-gray-600">
        {children}
      </div>
      {footer && <div className="mt-4 pt-4 border-t border-gray-100">{footer}</div>}
    </div>
  );
};

export default Card;
