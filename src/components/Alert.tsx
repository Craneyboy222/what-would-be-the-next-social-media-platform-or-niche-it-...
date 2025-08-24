import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

interface AlertProps {
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  onClose: () => void;
}

const Alert: React.FC<AlertProps> = ({ type, message, onClose }) => {
  const alertClasses = classNames('p-4 rounded-md shadow-md flex items-center', {
    'bg-green-100 text-green-800': type === 'success',
    'bg-red-100 text-red-800': type === 'error',
    'bg-yellow-100 text-yellow-800': type === 'warning',
    'bg-blue-100 text-blue-800': type === 'info'
  });

  return (
    <div className={alertClasses} role="alert" aria-live="assertive">
      <span className="flex-grow">{message}</span>
      <button onClick={onClose} className="ml-4 text-xl">&times;</button>
    </div>
  );
};

Alert.propTypes = {
  type: PropTypes.oneOf(['success', 'error', 'warning', 'info']).isRequired,
  message: PropTypes.string.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default Alert;
