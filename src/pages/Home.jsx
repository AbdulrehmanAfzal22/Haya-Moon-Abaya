import {LocalizedHeading} from '../locales/LocalizedHeading';
import {useProducts} from '../hooks/useProducts';
import AbayaShowcase from '../components/AbayaShowcase';
import LuxuryHero from '../components/LuxuryHero';
import WhyChooseUs from '../components/WhyChooseUs';
import LuxuryNewsletter from '../components/LuxuryNewsletter';
import InstagramPostEmbeds from '../components/InstagramPostEmbeds';
import {ShopByCategory,HomeProductSection,CustomerReviews} from '../components/HoodHomeSections';

export default function Home(){
  const query=useProducts();
  const products=query.data||[];
  const shared={loading:query.loading&&!query.data,error:query.error,retry:query.refresh};
  const newest=[...products].sort((a,b)=>new Date(b.created_at)-new Date(a.created_at));
  const bestSellers=products.filter(product=>product.best_seller);
  const featured=products.filter(product=>product.featured);

  return <>
    <LuxuryHero/>
    <div className="home-collection-flow">
      <ShopByCategory products={products}/>
      {featured.length>0&&<HomeProductSection id="featured" title={<LocalizedHeading phrase="Featured Abayas."/>} eyebrow="The collection" products={featured} {...shared}/>}
      {products.length>0&&<AbayaShowcase products={products}/>}
      {bestSellers.length>0&&<HomeProductSection id="best-sellers" title={<LocalizedHeading phrase="Style Picks."/>} eyebrow="Preview selection" products={bestSellers} link="/shop?edit=best-sellers" {...shared}/>}
      <WhyChooseUs/>
      <HomeProductSection id="new-arrivals" title={<LocalizedHeading phrase="New Arrivals."/>} products={newest} {...shared} emptyText="Product photos and details are coming soon."/>
      {products.length>0&&<CustomerReviews/>}
      <InstagramPostEmbeds/>
      <LuxuryNewsletter/>
    </div>
  </>;
}
