import {useLocale} from '../locales/LocaleContext';
import {productCardHref} from '../lib/categoryColourCards.mjs';
import BundleCardCollage from './BundleCardCollage';
import ProductPrice from './ProductPrice';
import {useState} from 'react';
import {ArrowUpRight,Eye,Heart,X} from 'lucide-react';
import {Link,useNavigate} from 'react-router-dom';
import {toast} from 'sonner';
import {useWishlist} from '../hooks/useWishlist';
import Modal from './common/Modal';
import {imageUrl} from '../lib/supabase';

export default function LuxuryProductCard({product,onQuickView,onWishlist,saving=false}){
  const {t} = useLocale();

  const navigate=useNavigate();
  const images=[...(product.product_images||[])].sort((a,b)=>a.position-b.position);
  const image=images[0];
  const alternateImage=images[1];
  const colors=product.is_bundle?[]:[...new Map((product.product_variants||[]).filter(variant=>variant.active&&variant.color).map(variant=>[variant.color,variant])).values()];
  return <article className={`luxury-product-card product-card--clickable ${product.is_bundle?'luxury-product-card--bundle':''}`}>
    <div className="luxury-product-card__visual">
      <Link to={productCardHref(product)} className="luxury-product-card__image-link" aria-label={t(product.name)}>
        {product.is_bundle?<BundleCardCollage product={product}/>:image?<><img className="luxury-product-card__image" src={imageUrl(image.path)} alt={t(image.alt||product.name)} loading="lazy" decoding="async"/>{alternateImage&&<img className="luxury-product-card__image luxury-product-card__image--alternate" src={imageUrl(alternateImage.path)} alt={alternateImage.alt||`${product.name}, alternate view`} loading="lazy" decoding="async"/>}</>:<span className="image-empty">{t("Image unavailable")}</span>}
      </Link>
      <div className="luxury-product-card__actions" aria-label={`${product.name} quick actions`}>
        <>{!product.enquiry_only&&<button type="button" onClick={()=>onWishlist?onWishlist(product):navigate(`/product/${product.id}`)} aria-label={`Add ${product.name} to wishlist`} disabled={saving}><Heart size={17}/><span>{saving?t("Saving…"):t("Save")}</span></button>}</>
        <button type="button" onClick={()=>onQuickView?onQuickView(product):navigate(`/product/${product.id}`)} aria-label={`${t('Quick view')}: ${t(product.name)}`}><Eye size={17}/><span>{t("Quick view")}</span></button>
      </div>
    </div>
    <div className="luxury-product-card__details">
      <div className="luxury-product-card__name"><Link className="product-card__primary-link" to={productCardHref(product)}>{t(product.name)}</Link><ProductPrice product={product}/></div>
      <p>{product.is_bundle?`${product.bundle_components?.length||product.product_images?.length||0} pieces · Choose colours & sizes`:t(product.categories?.name||'The collection')}</p>
      {colors.length>0&&<div className="luxury-product-card__swatches" aria-label={`Colours: ${colors.map(color=>color.color).join(', ')}`}>{colors.map(color=><span key={color.color} title={color.color} aria-label={color.color} style={{backgroundColor:color.color_hex||'#d8d2c9'}}/>)}</div>}
    </div>
  </article>;
}

export function LuxuryQuickView({product,onClose}){
  const {t} = useLocale();

  const wishlist=useWishlist(null,{enabled:false});
  const [saving,setSaving]=useState(false);
  const image=[...(product?.product_images||[])].sort((a,b)=>a.position-b.position)[0];

  async function saveToWishlist(){
    setSaving(true);
    try{await wishlist.add(product.id);toast.success('Saved to your wishlist.');}
    catch(error){toast.error(error.message);}
    finally{setSaving(false);}
  }

  if(!product)return null;
  return <Modal open={Boolean(product)} onClose={()=>onClose(null)} className="quick-view" labelledBy="quick-view-title">
    <button className="quick-view__close" type="button" onClick={()=>onClose(null)} aria-label={t("Close quick view")}><X size={20}/></button>
    <div className="quick-view__image">{product.is_bundle?<BundleCardCollage product={product}/>:image?<img src={imageUrl(image.path)} alt={t(image.alt||product.name)}/>:<span className="image-empty">{t("Image unavailable")}</span>}</div>
    <div className="quick-view__content"><p className="eyebrow">{t(product.categories?.name||'Haya Moon Abaya')}</p><h2 id="quick-view-title">{t(product.name)}</h2><p className="quick-view__price"><ProductPrice product={product}/></p><p>{t(product.description)}</p><>{!product.enquiry_only&&<button type="button" className="luxury-outline-button luxury-outline-button--dark" onClick={saveToWishlist} disabled={saving}><Heart size={16}/>{saving?t("Saving…"):'Save to wishlist'}</button>}</><Link className="luxury-text-link" to={productCardHref(product)} onClick={()=>onClose(null)}>Discover this piece <ArrowUpRight size={17}/></Link></div>
  </Modal>;
}