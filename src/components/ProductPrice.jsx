import {useLocale} from '../locales/LocaleContext';
import {money} from '../lib/supabase';
import {hasSale,sellingPrice} from '../lib/productPricing';
export default function ProductPrice({product,className=''}){
  const {t} = useLocale();
if(product.enquiry_only)return <span className={`product-price ${className}`}>{t("Price on request")}</span>;const onSale=hasSale(product);return <span className={`product-price ${onSale?'product-price--sale':''} ${className}`.trim()}>{onSale&&<del aria-label="Original price">{money(product.price_cents)}</del>}<strong aria-label={onSale?'Sale price':'Price'}>{product.enquiry_only?t("Price on request"):money(sellingPrice(product))}</strong></span>;}
