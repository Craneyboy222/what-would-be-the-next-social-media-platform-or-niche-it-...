import React from 'react';

interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  options: { value: string; label: string }[];
}

const Radio: React.FC<RadioProps> = ({ label, options, ...props }) => (
  <div className="mb-4">
    <fieldset>
      <legend className="text-gray-700 text-sm font-bold mb-2">{label}</legend>
      {options.map((option) => (
        <label key={option.value} className="inline-flex items-center mr-4">
          <input
            type="radio"
            value={option.value}
            {...props}
            className="form-radio text-indigo-600"
          />
          <span className="ml-2 text-gray-700">{option.label}</span>
        </label>
      ))}
    </fieldset>
  </div>
);

export default Radio;