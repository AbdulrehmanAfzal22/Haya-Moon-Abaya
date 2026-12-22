import {Globe2} from 'lucide-react';
import {languages, useLocale} from './LocaleContext';
import './locale.css';

const countries = [
  ['🇴🇲', 'Oman'], ['🇸🇦', 'Saudi Arabia'], ['🇦🇪', 'UAE'],
  ['🇶🇦', 'Qatar'], ['🇰🇼', 'Kuwait'], ['🇧🇭', 'Bahrain'],
];

export function LanguageSelector() {
  const {locale, setLocale, t} = useLocale();
  return (
    <div className="store-language" role="group" aria-labelledby="store-language-label">
      <span className="store-language__label" id="store-language-label">
        <Globe2 size={15} aria-hidden="true"/>
        {t('Language')}
      </span>
      <div className="store-language__options" dir="ltr">
        {languages.map(({code, name}) => (
          <button
            key={code}
            type="button"
            lang={code}
            dir="auto"
            aria-pressed={locale === code}
            onClick={() => setLocale(code)}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}

export function GulfRegions() {
  const {t} = useLocale();
  return (
    <section className="store-regions" aria-labelledby="store-regions-title">
      <h2 id="store-regions-title">{t('Gulf countries')}</h2>
      <ul>
        {countries.map(([flag, name]) => <li key={name}><span aria-hidden="true">{flag}</span><span>{t(name)}</span></li>)}
      </ul>
    </section>
  );
}
