import React from 'react';

interface BadgeProps {
  text: string;
  color?: string;
}

const Badge: React.FC<BadgeProps> = ({ text, color = 'bg-blue-500' }) => {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium leading-4 ${color} text-white`}
      role="status"
      aria-label={text}
    >
      {text}
    </span>
  );
};

export default Badge;
