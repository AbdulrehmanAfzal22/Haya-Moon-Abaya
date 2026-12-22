import {useLocale} from '../../locales/LocaleContext';
export default function Loader({label='Loading…',variant='legacy',className=''}){
  const {t} = useLocale();

  if(variant==='premium')return <div className={`me-loader ${className}`.trim()} role="status"><span className="me-loader__line" aria-hidden="true"/><span>{t(label)}</span></div>;
  return <div className={`state ${className}`.trim()} role="status"><span className="loading-line"/>{t(label)}</div>;
}