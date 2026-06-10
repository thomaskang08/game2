import { CheckIcon } from 'lucide-react';
import { usePopupStore } from '../store/usePopupStore';
import DateFoundContent from './DateFoundContent';

export default function PopupContainer() {
  const { isOpen, type, data, closePopup } = usePopupStore();

  if (!isOpen) return null;

  const renderContent = () => {
    switch (type) {
      case 'date-found':
        return <DateFoundContent person={data} />;
      default:
        return <p className="font-chinese text-center">{data}</p>;
    }
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-50" />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-amber-100 p-8 max-w-xl w-full">
        <button
          onClick={closePopup}
          className="absolute bottom-2 right-2 p-1 hover:bg-amber-200 rounded transition-colors"
        >
          <CheckIcon size={20} />
        </button>
        {renderContent()}
      </div>
    </>
  );
}
