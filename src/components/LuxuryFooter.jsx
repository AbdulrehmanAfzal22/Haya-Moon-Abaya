import {useLocale} from '../locales/LocaleContext';
import {GulfRegions} from '../locales/LocaleControls';
import {Link} from 'react-router-dom';
import BrandLogo from './BrandLogo';

export default function LuxuryFooter(){
  const {t} = useLocale();

  return <footer className="hood-footer">
    <svg className="hood-footer__wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
      <path className="hood-footer__wave-back" d="M0 25C160-10 260 75 440 30S720-5 900 30 1200 75 1440 20V90H0Z"/>
      <path d="M0 48C180 7 280 86 480 45S760 7 960 45 1260 86 1440 43V90H0Z"/>
    </svg>
    <div className="hood-footer__inner">
      <div className="hood-footer__brand"><Link to="/" aria-label="Haya Moon Abaya home"><BrandLogo/></Link><p>{t('Exclusive Dubai Collection')}.</p></div>
      <nav aria-label={t("Explore")}><h2>{t("Explore")}</h2><Link to="/#categories">{t("Categories")}</Link><Link to="/shop?sort=newest">{t("New Arrivals")}</Link><Link to="/shop">{t("Shop all")}</Link></nav>
      <nav aria-label={t("Customer care")}><h2>{t("Customer care")}</h2><Link to="/contact">{t("Contact")}</Link><Link to="/size-guide">{t("Size guide")}</Link><Link to="/faq">{t("FAQs")}</Link></nav>
      <nav aria-label="Haya Moon Abaya"><h2>Haya Moon Abaya</h2><Link to="/about">{t("About Us")}</Link><Link to="/#home-journal">{t("Newsletter")}</Link></nav>
      <GulfRegions/>
      <div className="hood-footer__legal"><small>© {new Date().getFullYear()} Haya Moon Abaya</small></div>
    </div>
  </footer>;
}
