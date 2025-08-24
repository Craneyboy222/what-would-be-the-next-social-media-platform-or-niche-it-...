import React from 'react';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Checkbox: React.FC<CheckboxProps> = ({ label, ...props }) => (
  <div className="mb-4">
    <label className="inline-flex items-center">
      <input
        type="checkbox"
        {...props}
        className="form-checkbox text-indigo-600"
      />
      <span className="ml-2 text-gray-700">{label}</span>
    </label>
  </div>
);

export default Checkbox;