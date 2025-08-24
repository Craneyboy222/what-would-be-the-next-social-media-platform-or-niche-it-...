import React from 'react';
import { TimePicker } from 'antd';
import 'antd/dist/antd.css';
import PropTypes from 'prop-types';

interface TimePickerProps {
  value: moment.Moment;
  onChange: (time: moment.Moment) => void;
  className?: string;
}

const CustomTimePicker: React.FC<TimePickerProps> = ({ value, onChange, className }) => {
  return (
    <TimePicker
      value={value}
      onChange={onChange}
      className={className}
      aria-label="Select time"
    />
  );
};

CustomTimePicker.propTypes = {
  value: PropTypes.object.isRequired,
  onChange: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default CustomTimePicker;
