import {useLocale} from '../locales/LocaleContext';
import {Link,Navigate,useParams} from 'react-router-dom';
import {ABOUT_TEXT} from '../config/hoodStore';

const content={
  about:['About Haya Moon Abaya',ABOUT_TEXT],
  contact:['Contact','Store contact details will be available when the shop opens.'],
  faq:['Frequently asked questions','This preview lets you browse the collection and try the shopping bag and wishlist.'],
  'size-guide':['Size guide','Measurements will be added to each product once sizing is confirmed.'],
  checkout:['Checkout preview','Your selections are saved in your bag. Checkout will open when the store launches.'],
};

export default function StoreInfo({kind}){
  const {t} = useLocale();

  const {category}=useParams();
  if(kind==='collection')return <Navigate to={`/shop?category=${encodeURIComponent(category)}`} replace/>;
  const [title,description]=content[kind];
  return <section className="page hood-info">
    <h1>{t(title)}</h1>
    <p className="lead">{t(description)}</p>
    <Link className="button outline" to={kind==='checkout'?'/cart':'/shop'}>{kind==='checkout'?t("Back to your bag"):t("Browse the collection")}</Link>
  </section>;
}
