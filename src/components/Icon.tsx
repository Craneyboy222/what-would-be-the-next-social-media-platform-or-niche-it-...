import React from 'react';

interface IconProps {
  name: string;
  size?: number;
}

const Icon: React.FC<IconProps> = ({ name, size = 24 }) => {
  return (
    <svg className={`icon-${name}`} width={size} height={size} aria-hidden="true">
      <use xlinkHref={`#icon-${name}`}></use>
    </svg>
  );
};

export default Icon;
