import { X } from 'lucide-react';
import { usePopupStore } from '../store/usePopupStore';

export default function PopupContainer() {
  const { isOpen, message, closePopup } = usePopupStore();

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-50" onClick={closePopup} />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-amber-100 border-hand-drawn p-8 max-w-md w-full">
        <button
          onClick={closePopup}
          className="absolute top-2 right-2 p-1 hover:bg-amber-200 rounded transition-colors"
        >
          <X size={20} />
        </button>
        <p className="text-gray-800 text-center my-6">{message}</p>
      </div>
    </>
  );
}
