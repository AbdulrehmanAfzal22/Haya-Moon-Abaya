import {useLocale} from '../../locales/LocaleContext';
import Button from './Button';

export default function ErrorState({error,retry}){
  const {t} = useLocale();

  return <div className="state error" role="alert"><h2>{t("Something needs attention")}</h2><p>{error?.message||error}</p>{retry&&<Button type="button" onClick={retry}>{t("Try again")}</Button>}</div>;
}