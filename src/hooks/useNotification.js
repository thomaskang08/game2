import { useState, useCallback } from 'react';

export const useNotification = () => {
  const [notifications, setNotifications] = useState([]);

  const notify = useCallback((message, duration = 3000) => {
    const id = Date.now() + Math.random();
    const notification = { id, message, duration };

    setNotifications(prev => [...prev, notification]);

    return id;
  }, []);

  const removeNotification = useCallback(id => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  return {
    notifications,
    notify,
    removeNotification,
  };
};
