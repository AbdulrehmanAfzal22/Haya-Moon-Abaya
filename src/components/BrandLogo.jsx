const logoSource = '/assets/brand/haya-moon-abaya.webp';

export default function BrandLogo({className = '', horizontal = false}) {
  if (horizontal) {
    return (
      <span className="haya-lockup" aria-hidden="true">
        <img src={logoSource} alt="" width="497" height="800" decoding="async" />
        <span className="haya-lockup__text">
          <strong>Haya Moon</strong>
          <span>Abaya</span>
        </span>
      </span>
    );
  }

  return (
    <img className={`hood-logo ${className}`} src={logoSource} alt="Haya Moon Abaya"
      width="497" height="800" decoding="async" />
  );
}
