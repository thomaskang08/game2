import { create } from 'zustand';

const useNotificationStore = create(set => ({
  notifications: [],
  notify: (message, duration = 3000) => {
    const id = Date.now() + Math.random();
    set(state => ({
      notifications: [
        ...state.notifications,
        {
          id,
          message,
          duration,
        },
      ],
    }));
    return id;
  },
  removeNotification: id =>
    set(state => ({
      notifications: state.notifications.filter(n => n.id !== id),
    })),
}));

export default useNotificationStore;
