import {useLocale} from '../locales/LocaleContext';
import {Heart,Search,ShoppingBag} from 'lucide-react';
import {Link} from 'react-router-dom';
import {useAuth} from '../hooks/useAuth';
import {useCart} from '../hooks/useCart';

export default function HeaderActions(){
  const {t} = useLocale();

  const {cartUserId}=useAuth();
  const cart=useCart(cartUserId);
  const itemCount=cart.items.reduce((total,item)=>total+(Number(item.quantity)||0),0);
  const bagLabel=itemCount?`${t('Shopping bag')} (${itemCount})`:t('Shopping bag');

  return <nav className="luxury-header__actions" aria-label={t("Shopping tools")}>
    <Link className="luxury-header__action luxury-header__action--search" to="/search" aria-label={t("Search the collection")} title={t("Search")}><Search size={19} strokeWidth={1.55}/><span className="luxury-header__action-label">{t("Search")}</span></Link>
    <Link className="luxury-header__action luxury-header__action--wishlist" to="/wishlist" aria-label={t("Wishlist")} title={t("Wishlist")}><Heart size={19} strokeWidth={1.55}/><span className="luxury-header__action-label">{t("Wishlist")}</span></Link>
    <Link className="luxury-header__action luxury-header__action--bag" to="/cart" aria-label={bagLabel} title={bagLabel}>
      <span className="luxury-header__bag-icon"><ShoppingBag size={19} strokeWidth={1.55}/>{itemCount>0&&<span className="luxury-header__bag-count" aria-hidden="true">{itemCount>99?'99+':itemCount}</span>}</span>
      <span className="luxury-header__action-label">{t("Bag")}</span>
    </Link>
  </nav>;
}
