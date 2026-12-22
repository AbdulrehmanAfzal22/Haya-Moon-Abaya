import {useLocale} from '../locales/LocaleContext';
import {LocalizedHeading} from '../locales/LocalizedHeading';
import {useState,useId} from 'react';
import {motion,useReducedMotion} from 'framer-motion';
import {ArrowRight,Mail,Shirt,Scissors,Sparkles} from 'lucide-react';
import {toast} from 'sonner';

export default function LuxuryNewsletter(){
  const {t} = useLocale();

  const [email,setEmail] = useState('');
  const [busy,setBusy] = useState(false);
  const [message,setMessage] = useState('');
  const [failed,setFailed] = useState(false);
  const emailId = useId();
  const reducedMotion = useReducedMotion();

  async function submit(event){
    event.preventDefault();
    if(busy) return;
    setBusy(true);
    setMessage('');
    setFailed(false);
    try{
      localStorage.setItem('haya-moon-newsletter-preview',email.trim());
      setEmail('');
      setMessage('Saved for this preview.');
      toast.success(t('Welcome to Haya Moon Abaya club.'));
    }catch(error){
      setFailed(true);
      setMessage(error.message||'Please try again in a moment.');
    }finally{
      setBusy(false);
    }
  }

  return <section className="hood-newsletter" aria-labelledby="hood-newsletter-title" id="home-journal">
    <svg className="hood-newsletter__wave" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
      <path vectorEffect="non-scaling-stroke" d="M0 34C210 12 333 55 540 43S810 21 980 34 1245 58 1440 36V100H0Z"/>
    </svg>
    <span className="hood-doodle hood-doodle--one" aria-hidden="true"><Scissors/></span>
    <span className="hood-doodle hood-doodle--two" aria-hidden="true"><Shirt/></span>
    <span className="hood-doodle hood-doodle--three" aria-hidden="true"><Sparkles/></span>
    <div className="hood-newsletter__inner">
      <div className="hood-newsletter__copy">
        <p className="hood-club-badge"><Scissors size={14}/> Haya Moon Abaya CLUB <Sparkles size={13}/></p>
        <h2 id="hood-newsletter-title"><LocalizedHeading phrase="Notes from the studio." breakBeforeLast/></h2>
        <p>{t("New arrivals and little notes from the studio.")}<br/>{t("A fresh perspective, straight to your inbox.")}</p>
        <div className="hood-newsletter__tags">
          <span>{t("New drops")+' '}<Shirt size={14}/></span>
          <span>{t("Studio notes")+' '}<Mail size={14}/></span>
          <span>{t("A little inspiration")+' '}<Sparkles size={14}/></span>
        </div>
      </div>
      <div className="hood-newsletter__card">
        <motion.span
          className="hood-newsletter__stamp"
          aria-hidden="true"
          whileInView={reducedMotion ? undefined : {y:[0,-7,0],rotate:[-12,-7,-12]}}
          transition={{duration:4.6,repeat:Infinity,ease:'easeInOut'}}
        >
          <Mail size={29}/>
        </motion.span>
        <h3>{t("Keep me in the loop")+' '}<span className="hood-arrow-bubble" aria-hidden="true">↗</span></h3>
        <p>{t("A short note for your next wardrobe chapter.")}</p>
        <form onSubmit={submit}>
          <label htmlFor={emailId}>{t("Email address")}</label>
          <input id={emailId} type="email" name="email" autoComplete="email" placeholder={t("Your email goes here…")} maxLength={254} required value={email} onChange={event=>setEmail(event.target.value)} disabled={busy}/>
          <motion.button type="submit" disabled={busy} whileTap={reducedMotion ? undefined : {scale:.985}}>
            {busy ? t("Joining the club…") : t("Count me in")} <ArrowRight size={19}/>
          </motion.button>
          <p className={`hood-newsletter__status ${failed?'is-error':''}`} role={failed?'alert':'status'} aria-live="polite">{t(message)}</p>
        </form>
      </div>
    </div>
  </section>;
}
