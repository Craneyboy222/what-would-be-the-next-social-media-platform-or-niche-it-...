import React from 'react';

interface NotificationProps {
  title: string;
  message: string;
  onClose: () => void;
}

const Notification: React.FC<NotificationProps> = ({ title, message, onClose }) => {
  return (
    <div className="bg-white shadow-md rounded-md p-4 max-w-sm w-full">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-lg font-bold">{title}</h3>
        <button onClick={onClose} aria-label="Close notification" className="text-gray-500">&times;</button>
      </div>
      <p>{message}</p>
    </div>
  );
};

export default Notification;
