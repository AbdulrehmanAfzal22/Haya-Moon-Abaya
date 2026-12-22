import {useLocale} from '../../locales/LocaleContext';
export default function ShopHeader(){
  const {t} = useLocale();

  return <header className="shop-header">
    <p className="shop-eyebrow">{t("Collection")}</p>
    <h1>{t("Explore Haya Moon Abaya")}</h1>
    <p className="shop-header__description">{t("Browse black, coloured and embroidered abayas.")}</p>
  </header>;
}