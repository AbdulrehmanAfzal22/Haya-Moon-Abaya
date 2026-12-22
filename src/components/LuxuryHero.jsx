import {useLocale} from '../locales/LocaleContext';
import {Link} from 'react-router-dom';

const imageBase = '/assets/campaign/haya-moon-hero';
const imageSources = [960, 1774, 3840, 7680].map(width => `${imageBase}-${width}.webp ${width}w`).join(', ');

export default function LuxuryHero() {
  const {t} = useLocale();

  return (
    <section className="luxury-hero home-hero" aria-labelledby="hero-title">
      <h1 id="hero-title" className="visually-hidden">Haya Moon Abaya</h1>
      <img
        className="home-hero__photo"
        src={`${imageBase}-1774.webp`}
        srcSet={imageSources}
        sizes="(max-width: 760px) 155vw, 100vw"
        alt={t("Three models in burgundy, brown and powder blue abayas")}
        width="1774"
        height="887"
        fetchPriority="high"
        decoding="async"
      />
      <div className="home-hero__actions">
        <Link className="home-hero__button home-hero__button--primary" to="/shop">{t("Shop the Collection")}</Link>
        <Link className="home-hero__button home-hero__button--secondary" to="/shop?sort=newest">{t("New Arrivals")}</Link>
      </div>
    </section>
  );
}
