import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import PropTypes from 'prop-types';

interface DatePickerProps {
  selected: Date;
  onChange: (date: Date) => void;
  className?: string;
}

const CustomDatePicker: React.FC<DatePickerProps> = ({ selected, onChange, className }) => {
  return (
    <DatePicker
      selected={selected}
      onChange={onChange}
      className={`datepicker ${className}`}
      aria-label="Select date"
    />
  );
};

CustomDatePicker.propTypes = {
  selected: PropTypes.instanceOf(Date).isRequired,
  onChange: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default CustomDatePicker;
