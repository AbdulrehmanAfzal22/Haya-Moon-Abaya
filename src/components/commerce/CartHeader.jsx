import {useLocale} from '../../locales/LocaleContext';
import {Link} from 'react-router-dom';

export default function CartHeader({count=0}){
  const {t} = useLocale();
  return <header className="commerce-page-header cart-header">
    <p className="commerce-eyebrow">Haya Moon Abaya · Your edit</p>
    <h1>{t('Your Collection')}</h1>
    <p>{count} {t(count===1?'piece':'pieces')}</p>
    <Link to="/shop">{t('Continue exploring')} <span aria-hidden="true">↗</span></Link>
  </header>;
}