import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useNotificationStore = create(
  persist(
    set => ({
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
      resetNotifications: () => set({ notifications: [] }),
    }),
    {
      name: 'notification-storage',
    }
  )
);

export default useNotificationStore;
