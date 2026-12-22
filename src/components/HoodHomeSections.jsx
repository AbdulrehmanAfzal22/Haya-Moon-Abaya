import {useLocale} from '../locales/LocaleContext';
import {LocalizedHeading} from '../locales/LocalizedHeading';
import {getActiveCategories} from '../services/catalog';
import {Link} from 'react-router-dom';
import {ArrowUpRight,Shirt,Package} from 'lucide-react';
import {CATEGORIES} from '../config/hoodStore';
import {imageUrl,categoryImageUrl} from '../lib/supabase';
import LuxuryProductCard from './LuxuryProductCard';
import {useQuery} from '../hooks/useQuery';
const categoryCovers = {
  'black-abayas': 'haya-black-wide-sleeve-abaya',
  'colour-abayas': 'haya-blush-pink-lace-abaya',
  'embroidered-abayas': 'haya-burgundy-embellished-abaya',
};

export function ShopByCategory({products = []}) {
  const {t} = useLocale();

  const {data: categories} = useQuery(getActiveCategories, []);
  return (
    <section className="hood-section" id="categories" aria-labelledby="category-title">
      <div className="hood-section__heading">
        <div>
          <p className="hood-kicker">{t("Abaya collections")}</p>
          <h2 id="category-title"><LocalizedHeading phrase="Shop by Category."/></h2>
        </div>
        <Link to="/shop">{t("Shop all")+' '}<span className="hood-arrow-bubble" aria-hidden="true"><ArrowUpRight size={14}/></span></Link>
      </div>
      <div className="hood-categories">
        {CATEGORIES.map(category => {
          const record = categories?.find(item => item.slug === category.slug);
          const matches = products.filter(product => product.categories?.slug === category.slug);
          const cover = matches.find(product => product.id === categoryCovers[category.slug]) ?? matches[0];
          const image = categoryImageUrl(record?.image_path) ?? imageUrl(cover?.product_images?.[0]?.path);
          return (
            <Link key={category.slug} to={`/shop?category=${category.slug}`} className="hood-category">
              <div className="hood-category__art">
                {image ? <img src={image} alt="" loading="lazy" decoding="async"/> : <Shirt size={48} strokeWidth={1} aria-hidden="true"/>}
                <span className="hood-arrow-bubble" aria-hidden="true"><ArrowUpRight size={14}/></span>
              </div>
              <div className="hood-category__copy">
                <h3>{t(category.name)}</h3>
                <p>{t(category.tag)}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
export function HomeProductSection({title,eyebrow,products=[],loading,error,retry,emptyText,link='/shop',id}){
  const {t} = useLocale();
return <section className="hood-section hood-home-products" id={id}><div className="hood-section__heading"><div>{eyebrow&&<p className="hood-kicker">{t(eyebrow)}</p>}<h2>{title}</h2></div><Link to={link}>{t("View all")+' '}<span className="hood-arrow-bubble" aria-hidden="true"><ArrowUpRight size={14}/></span></Link></div>{loading?<p className="hood-section__empty" role="status">{t("Loading the collection…")}</p>:error?<div className="hood-section__empty" role="alert"><p>{t("We couldn’t load these pieces.")}</p><button className="button outline" onClick={retry}>{t("Try again")}</button></div>:products.length?<div className="hood-home-products__grid">{products.slice(0,4).map(p=><LuxuryProductCard product={p} key={p.id}/>)}</div>:<div className="hood-section__empty"><Package size={27}/><p>{t(emptyText)}</p><Link to={link}>{t("Explore the shop")+' '}<span className="hood-arrow-bubble" aria-hidden="true"><ArrowUpRight size={14}/></span></Link></div>}</section>;}
export {default as CustomerReviews} from './CustomerReviews';
