import {useLocale} from './LocaleContext';

export function LocalizedHeading({phrase, breakBeforeLast = false}) {
  const {t} = useLocale();
  const text = t(phrase);
  const boundary = text.lastIndexOf(' ');
  if (boundary < 0) return <em className="heading-highlight">{text}</em>;
  return <>{text.slice(0, boundary)}{breakBeforeLast ? <br/> : ' '}<em className="heading-highlight">{text.slice(boundary + 1)}</em></>;
}
