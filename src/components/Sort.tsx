import React from 'react';

interface SortProps {
  options: { value: string, label: string }[];
  onSortChange: (value: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, onSortChange }) => {
  return (
    <select
      className="border border-gray-300 rounded px-3 py-2"
      onChange={(e) => onSortChange(e.target.value)}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default Sort;