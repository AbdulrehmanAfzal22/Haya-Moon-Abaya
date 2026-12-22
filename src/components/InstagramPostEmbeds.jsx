import {useLocale} from '../locales/LocaleContext';
import {LocalizedHeading} from '../locales/LocalizedHeading';
import {useEffect,useRef,useState} from 'react';
import {ChevronLeft,ChevronRight,Instagram,Play,X} from 'lucide-react';
import Modal from './common/Modal';
import '../styles/instagram-embeds.css';

const posts = [
  ['reel', 'DhNlbzpv277', 'Black abaya with tonal details'],
  ['p', 'DhGWh7SiLUz', 'Brown lace-trim abaya'],
  ['reel', 'DhCoNwCI8jK', 'Champagne embroidered abaya'],
  ['p', 'DgkvidZiDk1', 'Burgundy embellished abaya'],
  ['p', 'DgfW-OpCA3m', 'Black abaya with embellished cuff'],
  ['p', 'DgfWlQKCF2t', 'Navy abaya with tonal embroidery'],
  ['p', 'DgZhjDbiJ8I', 'Black abaya with silver floral detailing'],
];

export default function InstagramPostEmbeds(){
  const {t, rtl} = useLocale();

  const rail = useRef(null);
  const [preview,setPreview] = useState(null);
  const [edges,setEdges] = useState({start:true,end:false});

  useEffect(()=>{
    const track = rail.current;
    const observer = new ResizeObserver(updateEdges);
    observer.observe(track);
    updateEdges();
    return ()=>observer.disconnect();
  },[rtl]);

  function updateEdges(){
    const {scrollLeft,clientWidth,scrollWidth} = rail.current;
    const offset = Math.abs(scrollLeft);
    const start = offset <= 2;
    const end = offset + clientWidth >= scrollWidth - 2;
    setEdges(current=>current.start===start&&current.end===end ? current : {start,end});
  }

  function scroll(direction){
    const track = rail.current;
    const [first,second] = track.children;
    const step = second.offsetLeft - first.offsetLeft;
    const stride = Math.abs(step);
    const visible = Math.round(track.clientWidth / stride);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({left:direction*visible*step,behavior:reducedMotion?'instant':'smooth'});
  }

  return <section id="instagram" className="hood-section hood-instagram-embeds" aria-labelledby="hood-instagram-title">
    <svg className="hood-instagram-wave" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 55C210 30 296 73 502 56S775 34 979 53 1246 75 1440 51V93C1260 103 1170 92 960 93S720 101 480 94 210 88 0 95Z" vectorEffect="non-scaling-stroke"/>
    </svg>
    <div className="hood-section__heading">
      <div>
        <a className="hood-instagram-profile" href="https://www.instagram.com/hayamoonabaya/" target="_blank" rel="noreferrer"><Instagram size={15} aria-hidden="true"/> @hayamoonabaya</a>
        <h2 id="hood-instagram-title"><LocalizedHeading phrase="From Instagram"/></h2>
      </div>
      <div className="hood-instagram-controls" role="group" aria-label="Instagram carousel controls">
        <button type="button" onClick={()=>scroll(-1)} disabled={edges.start} aria-label={t("Previous Instagram posts")} aria-controls="hood-instagram-grid"><ChevronLeft size={18} aria-hidden="true"/></button>
        <button type="button" onClick={()=>scroll(1)} disabled={edges.end} aria-label={t("Next Instagram posts")} aria-controls="hood-instagram-grid"><ChevronRight size={18} aria-hidden="true"/></button>
      </div>
    </div>
    <div id="hood-instagram-grid" className="hood-instagram-embeds__grid" ref={rail} onScroll={updateEdges} role="region" aria-label="Instagram posts and reels" tabIndex={0}>
      {posts.map(([kind,code,title])=>{
        const url = `https://www.instagram.com/${kind}/${code}/`;
        const label = kind==='reel' ? 'Reel' : 'Post';
        return <article key={code} className="hood-instagram-card">
          <button className="hood-instagram-card__cover" type="button" onClick={()=>setPreview({url,title})} aria-label={`${t('Preview')}: ${t(title)}`}>
            <img src={`/assets/instagram/${code}.webp`} alt="" loading="lazy" decoding="async"/>
            <span className="hood-instagram-card__badge">{t(label)}</span>
            <span className="hood-instagram-card__action" aria-hidden="true">{kind==='reel'?<Play size={20} fill="currentColor"/>:<Instagram size={21}/>}</span>
          </button>
          <div className="hood-instagram-card__caption">
            <h3>{t(title)}</h3>
            <a href={url} target="_blank" rel="noreferrer">{t("Open on Instagram")}</a>
          </div>
        </article>;
      })}
    </div>
    <Modal open={Boolean(preview)} onClose={()=>setPreview(null)} labelledBy="hood-instagram-preview-title" className="hood-instagram-preview">
      {preview&&<>
        <header>
          <h3 id="hood-instagram-preview-title">{t(preview.title)}</h3>
          <button type="button" onClick={()=>setPreview(null)} aria-label={t("Close Instagram preview")}><X size={22} aria-hidden="true"/></button>
        </header>
        <iframe src={`${preview.url}embed/`} title={`${t('Preview')}: ${t(preview.title)}`} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen/>
        <a className="hood-instagram-preview__link" href={preview.url} target="_blank" rel="noreferrer">{t("Open on Instagram")}</a>
      </>}
    </Modal>
  </section>;
}
