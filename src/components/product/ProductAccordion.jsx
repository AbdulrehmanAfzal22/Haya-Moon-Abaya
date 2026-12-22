import {useLocale} from '../../locales/LocaleContext';
import {ChevronDown} from 'lucide-react';

export default function ProductAccordion({product}){
  const {t} = useLocale();

  const sections=[
    {title:'Description',content:product.description||'Product details will be shared soon.'},
    {title:'Materials',content:product.materials||product.ingredients||'Fabric composition to be confirmed.'},
    {title:'Shipping',content:'Delivery details will be confirmed at launch.'},
    {title:'Care instructions',content:product.care||'Care instructions to be confirmed.'},
  ];

  return <section className="product-accordion" aria-label={t("Product details")}>{sections.map((section,index)=><details key={section.title} open={index===0}><summary><span>{t(section.title)}</span><ChevronDown size={17}/></summary><p>{t(section.content)}</p></details>)}</section>;
}