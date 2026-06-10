import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import useNotificationStore from '../store/useNotificationStore';

const Notification = ({ message, duration = 3000, onClose }) => {
  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={`px-4 py-3 pr-10 border-hand-drawn font-chinese bg-amber-300 relative`}
    >
      {message}
      <button
        onClick={onClose}
        className="absolute top-1/2 -translate-y-1/2 right-1 w-6 h-6 flex items-center justify-center hover:bg-amber-400 rounded transition-colors"
        aria-label="Close notification"
      >
        ×
      </button>
    </motion.div>
  );
};

const NotificationContainer = () => {
  const { notifications, removeNotification } = useNotificationStore();

  return (
    <div className="fixed bottom-8 right-4 z-50 flex flex-col gap-2">
      <AnimatePresence>
        {notifications.map(notification => (
          <Notification
            key={notification.id}
            message={notification.message}
            type={notification.type}
            duration={notification.duration}
            onClose={() => removeNotification(notification.id)}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default NotificationContainer;
