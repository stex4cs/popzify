/**
 * Nase posete se ne mere.
 *
 * Otvori bilo koju stranu sa `?interno=1` i taj pregledac se pamti kao
 * nas: GA4 dobija svoj zvanicni prekidac (`ga-disable-<ID>`), GTM
 * kontejner i Meta piksel se ne ucitavaju. `?interno=0` vraca merenje.
 *
 * Zasto ne filter po IP adresi u GA4: adresa se menja (telefon, druga
 * mreza), a filter treba i rucno aktivirati. Ovo vazi gde god da smo.
 * Za svaki uredjaj i pregledac se ukljucuje posebno, jednom.
 *
 * Bez ovoga su nase probe upita isle u GA4 kao pravi `generate_lead`,
 * a odatle u Google Ads, koji bi na njima ucio koga da trazi.
 *
 * Izraz se ugradjuje u inline skripte, pa mora biti cist JavaScript
 * koji radi i kad je skladiste zabranjeno (tada meri, kao i do sada).
 */
export const JE_INTERNO = `(function(){try{var q=new URLSearchParams(location.search).get('interno');if(q==='1')localStorage.setItem('popzify_interno','1');if(q==='0')localStorage.removeItem('popzify_interno');return localStorage.getItem('popzify_interno')==='1'}catch(e){return false}})()`;
