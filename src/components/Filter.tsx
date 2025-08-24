import React from 'react';

interface FilterProps {
  options: string[];
  onSelect: (selectedOption: string) => void;
}

const Filter: React.FC<FilterProps> = ({ options, onSelect }) => {
  return (
    <div className="flex flex-wrap">
      {options.map((option) => (
        <button
          key={option}
          className="m-2 px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
          onClick={() => onSelect(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
};

export default Filter;