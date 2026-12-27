import { track } from '../analytics';
import { LOCALES, useLocaleStore } from '../store/useLocaleStore';
import { useT } from '../i18n/strings';

// The language, as small words side by side, the chosen one underlined. Each
// is written in its own language. Used on the first screen and in Settings.
export default function LanguageChoice({ className = '' }) {
  const t = useT();
  const locale = useLocaleStore(state => state.locale);
  const setLocale = useLocaleStore(state => state.setLocale);
  return (
    <div className={`flex items-baseline gap-5 ${className}`}>
      {LOCALES.map(option => (
        <button
          key={option}
          type="button"
          lang={option}
          aria-pressed={locale === option}
          onClick={() => {
            if (locale === option) return;
            track('setting_changed', { setting: 'language', locale: option });
            setLocale(option);
          }}
          className={`underline-offset-4 decoration-1 transition-colors ${locale === option ? 'underline text-black' : 'text-gray-600 hover:text-black'}`}
        >
          {t(`language.${option}`)}
        </button>
      ))}
    </div>
  );
}
