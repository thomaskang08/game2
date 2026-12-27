import { XIcon } from 'lucide-react';
import { usePopupStore } from '../store/usePopupStore';
import DateFoundContent from './DateFoundContent';
import VerdictContent from './VerdictContent';
import MarkdownRenderer from './MarkdownRenderer';
import { useT } from '../i18n/strings';
import { useLocaleStore } from '../store/useLocaleStore';
import { personName } from '../i18n/names';

export default function PopupContainer() {
  const { isOpen, type, data, closePopup } = usePopupStore();
  const t = useT();
  const locale = useLocaleStore(state => state.locale);

  if (!isOpen) return null;

  const renderContent = () => {
    switch (type) {
      case 'date-found':
        return <DateFoundContent person={data} />;
      case 'verdict':
        return <VerdictContent person={data} />;
      default:
        return (
          <div className="font-chinese p-4">
            <MarkdownRenderer content={data} />
          </div>
        );
    }
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-50" />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-amber-100 w-[50vw] max-w-[800px] max-h-[80vh] flex flex-col">
        <div className="sticky top-0 py-1 w-full bg-amber-200 flex items-center font-newspaper z-10">
          <button
            onClick={closePopup}
            className="hover:bg-amber-400 rounded transition-colors mx-1"
          >
            <XIcon size={20} />
          </button>
          <p className="text-md font-bold text-center mx-auto">
            {type === 'date-found'
              ? t('popup.dateFound', { name: personName(data, locale) })
              : type === 'verdict'
                ? t('popup.accusation', { name: personName(data, locale) })
                : t('popup.information')}
          </p>
        </div>
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain">
          {renderContent()}
        </div>
      </div>
    </>
  );
}
