import {useLocale} from '../../locales/LocaleContext';
export default function CollectionNav({categories=[],params,onSelect}){
  const {t} = useLocale();

  const selectedCategory=params.get('category');
  const isBestSellers=params.get('edit')==='best-sellers'&&!selectedCategory;
  const isNew=params.get('sort')==='newest'&&!selectedCategory&&!isBestSellers;
  const allSelected=!selectedCategory&&!isNew&&!isBestSellers;

  return <nav className="shop-collection-nav" aria-label={t("Browse the collection")}>
    <span className="shop-collection-nav__label">{t('The edit')}</span>
    <div className="shop-collection-nav__items">
      <button type="button" className={allSelected?'is-active':''} aria-current={allSelected?'page':undefined} onClick={()=>onSelect('all')}>{t("All")}</button>
      <button type="button" className={isNew?'is-active':''} aria-current={isNew?'page':undefined} onClick={()=>onSelect('newest')}>{t("New arrivals")}</button>
      <button type="button" className={isBestSellers?'is-active':''} aria-current={isBestSellers?'page':undefined} onClick={()=>onSelect('best-sellers')}>{t('Style Picks')}</button>
      {categories.length>0&&<span className="shop-collection-nav__group">{t("Categories")}</span>}
      {categories.map(category=><button key={category.id} type="button" className={(selectedCategory===category.id||selectedCategory===category.slug)?'is-active':''} aria-current={(selectedCategory===category.id||selectedCategory===category.slug)?'page':undefined} onClick={()=>onSelect(category.slug||category.id)}>{t(category.name)}</button>)}
    </div>
  </nav>;
}