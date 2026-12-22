import {useLocale} from '../../locales/LocaleContext';
import ProductPrice from '../ProductPrice';
import {Link} from 'react-router-dom';
import {ArrowUpRight,Truck} from 'lucide-react';

export default function ProductInfo({product,children}){
  const {t} = useLocale();

  const category=product.categories;

  return <section className="product-info" aria-labelledby="product-title">
    <nav className="product-breadcrumbs" aria-label="Breadcrumb">
      <Link to="/">{t("Home")}</Link><span aria-hidden="true">/</span><Link to={category?.slug?`${category.is_accessory?'/accessories':'/collections'}/${encodeURIComponent(category.slug)}`:'/shop'}>{t(category?.name||'Collection')}</Link><span aria-hidden="true">/</span><span aria-current="page">{t(product.name)}</span>
    </nav>
    <p className="product-info__category">{t(category?.name||'Collection')}</p>
    <h1 id="product-title">{t(product.name)}</h1>
    <p className="product-info__price"><span>{t("Demo price ·")+' '}</span><ProductPrice product={product}/></p>
    <p className="product-info__description">{t(product.description)}</p>
    {product.is_bundle&&<p className="product-options-note">One fixed price · Choose options for each included item</p>}
    {product.enquiry_only&&<p className="product-options-note">{t("Enquire for pricing and options")}</p>}
    {children}
    <div className="product-shipping-note"><Truck size={17}/><p><strong>{t("Shipping preview · Rs. 300")}</strong><span>{t("Delivery costs will be confirmed at launch.")}</span></p><ArrowUpRight size={15}/></div>
  </section>;
}