import { useState, useCallback } from 'react';

export const useNotification = () => {
  const [permission, setPermission] = useState(Notification.permission);

  const requestPermission = useCallback(() => {
    if (Notification.permission === 'default') {
      Notification.requestPermission().then((result) => {
        setPermission(result);
      });
    }
  }, []);

  const notify = useCallback((title: string, options?: NotificationOptions) => {
    if (permission === 'granted') {
      new Notification(title, options);
    }
  }, [permission]);

  return { permission, requestPermission, notify };
};