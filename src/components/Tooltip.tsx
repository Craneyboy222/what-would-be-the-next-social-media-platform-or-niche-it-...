import React from 'react';

interface TooltipProps {
  text: string;
  children: React.ReactNode;
}

const Tooltip: React.FC<TooltipProps> = ({ text, children }) => {
  return (
    <div className="relative group">
      {children}
      <div className="absolute bottom-full mb-2 hidden group-hover:block px-2 py-1 bg-black text-white text-xs rounded shadow-lg" role="tooltip">
        {text}
      </div>
    </div>
  );
};

export default Tooltip;
