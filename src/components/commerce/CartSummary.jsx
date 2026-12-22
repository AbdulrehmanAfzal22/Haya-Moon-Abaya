import {useLocale} from '../../locales/LocaleContext';
import {DELIVERY_CENTS} from '../../lib/checkoutPolicy.mjs';
import {ArrowRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import {money} from '../../lib/supabase';

export default function CartSummary({subtotal,unavailable}){
  const {t} = useLocale();
  return <aside className="commerce-summary cart-order-summary" aria-labelledby="cart-summary-title">
    <p className="commerce-eyebrow">A considered choice</p>
    <h2 id="cart-summary-title">{t('Order summary')}</h2>
    <dl className="commerce-summary__rows"><div><dt>{t('Subtotal')}</dt><dd>{money(subtotal)}</dd></div><div><dt>{t('Shipping')}</dt><dd className="commerce-summary__free">{money(DELIVERY_CENTS)}</dd></div><div><dt>{t('Discount')}</dt><dd>—</dd></div></dl>
    <div className="commerce-summary__total"><span>{t('Total')}</span><strong>{money(subtotal+DELIVERY_CENTS)}</strong></div>
    {unavailable?<p className="commerce-summary__notice" role="alert">{t('Update unavailable pieces before continuing to checkout.')}</p>:<Link className="commerce-primary-button" to="/checkout">{t('Proceed to checkout')} <ArrowRight size={17}/></Link>}
    <p className="commerce-summary__shipping-note">{t('Prices and shipping are for the storefront preview.')}</p>
  </aside>;
}