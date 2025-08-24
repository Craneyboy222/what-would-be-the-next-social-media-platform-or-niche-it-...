import { useState } from 'react';

export const useNotification = () => {
  const [permission, setPermission] = useState(Notification.permission);

  const requestPermission = () => {
    if (permission !== 'granted') {
      Notification.requestPermission().then(status => {
        setPermission(status);
      });
    }
  };

  const notify = (title: string, options?: NotificationOptions) => {
    if (permission === 'granted') {
      new Notification(title, options);
    }
  };

  return { requestPermission, notify };
};