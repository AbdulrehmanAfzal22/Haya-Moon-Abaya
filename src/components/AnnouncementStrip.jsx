import {useLocale} from '../locales/LocaleContext';
import './AnnouncementStrip.css';

const announcements=[
 'Haya Moon Abaya',
 'Black Abayas',
 'Colour Abayas',
 'Embroidered Abayas',
 'Exclusive Dubai Collection',
];

export default function AnnouncementStrip(){
  const {t} = useLocale();

 return <aside className="hood-announcement" aria-label={t("Store announcements")}>
  <div className="hood-announcement__track">
   {[0,1].map(copy=><ul className="hood-announcement__group" key={copy} aria-hidden={copy===1?true:undefined}>
    {announcements.map(message=><li key={message}>{t(message)}</li>)}
   </ul>)}
  </div>
 </aside>;
}
