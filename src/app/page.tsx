import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { ArrowRight, Calendar, Users, Tag, Heart, PersonStanding, Waves, Palette, PawPrint, Landmark, Music, Gamepad2, Trees, Check, MapPin, Star, Play, QrCode, Bell, ChevronDown } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';

const perks: [LucideIcon, string, string][] = [[Calendar,'Hundratals','aktiviteter'],[Users,'För hela','familjen'],[Tag,'Spara','pengar'],[Heart,'Hälsa, lärande','och gemenskap']];
const cats: [LucideIcon, string, string, number, string][] = [[PersonStanding,'Lek och','äventyr',142,'#149a22'],[Waves,'Bad och','vatten',89,'#0787d9'],[Palette,'Konst och','skapande',76,'#f29d00'],[PawPrint,'Djur och','natur',58,'#149a22'],[Landmark,'Museer och','kultur',54,'#2636b8'],[Music,'Dans och','musik',97,'#b02aa8'],[Gamepad2,'Spel och','upplevelser',71,'#0767d9'],[Trees,'Familje-','utflykter',120,'#149a22']];
const plans: [string, number, string[]][] = [['Basic',299,['4 besök/mån','Standardaktiviteter','Max 2 besök per anläggning']],['Plus',499,['8 besök/mån','Större utbud','Max 3 besök per anläggning']],['Premium',799,['12 besök/mån','Alla aktiviteter','Max 4 besök per anläggning']]];
const chips: [LucideIcon, string][] = [[PersonStanding,'Lek & äventyr'],[Waves,'Bad & vatten'],[Landmark,'Kultur & museum'],[Palette,'Ridning'],[Music,'Dans & musik'],[Gamepad2,'Spel & VR']];
const places: [string, string, string, string][] = [['Lek och äventyr','JumpYard Stockholm','Kista • 3,2 km','4,8 (327)'],['Bad och vatten','Eriksdalsbadet','Södermalm • 4,1 km','4,6 (512)'],['Djur och natur','Solbacka Ridklubb','Järfälla • 6,4 km','4,9 (198)'],['Museer och kultur','Tekniska museet','Östermalm • 5,8 km','4,7 (1 024)'],['Dans och musik','Danscenter Stockholm','Vasastan • 2,9 km','4,8 (221)']];
const quotes: [string, string][] = [['KidsPass har gjort vardagen enklare och roligare för hela familjen!','Sara, mamma till två barn'],['Barnen älskar variationen! Vi upptäcker nya aktiviteter varje månad.','Ali, pappa till 3 barn'],['Smidigt, prisvärt och fullt med roliga aktiviteter. Rekommenderas varmt!','Emma, mamma till ett barn'],['Ett medlemskap som verkligen får barnen att röra sig mer.','Johan, pappa till två barn']];
const appFeatures: [LucideIcon, string][] = [[Calendar,'Boka på sekunder'],[QrCode,'Checka in med QR-kod'],[Bell,'Håll koll på bokningar']];

const Btn = ({ children, cls = '', to = 'medlemskap' }: { children: ReactNode; cls?: string; to?: string }) => <a href={`#${to}`} className={`btn ${cls}`}>{children}</a>;
const Head = ({ title, link }: { title: string; link: string }) => <div className="head"><h2>{title}</h2><a href="#">{link} <ArrowRight size={14}/></a></div>;

export default function Home() {
  return <main className="page">
    <Header/>

    <section className="hero">
      <div className="heroText">
        <h1>Ett medlemskap.<br/>Hundratals <em>aktiviteter</em><br/>för hela familjen.</h1>
        <p>Lek, rörelse, lärande och upplevelser för barn upp till 18 år<br/>– till ett bättre pris.</p>
        <div className="actions"><Btn>Bli medlem idag <ArrowRight size={14}/></Btn><Btn cls="ghost">Prova gratis i 14 dagar</Btn></div>
        <ul>{perks.map(([I,a,b]) => <li key={a}><I size={22}/>{a}<br/>{b}</li>)}</ul>
      </div>
      <img src="/img/hero.jpg" alt="Glada barn i ett bollhav"/>
    </section>

    <section id="upptack" className="wrap">
      <Head title="Upptäck våra aktivitetskategorier" link="Se alla kategorier"/>
      <div className="cats">{cats.map(([I,a,b,n,c],i) => <article key={a}><img src={`/img/cat${i}.jpg`} alt=""/><h3><I color={c} size={25}/><span>{a}<br/>{b}</span></h3><small>{n} anläggningar</small></article>)}</div>
    </section>

    <section id="medlemskap" className="plans">
      <h2>Välj det medlemskap<br/>som passar er familj</h2>
      {plans.map(([n,p,list]) => <article key={n} className={n==='Plus'?'hot':''}>
        {n==='Plus' && <b className="badge">Populärast</b>}
        <h3>{n}</h3><div className="price">{p} kr <span>/ månad</span></div>
        <ul>{list.map(t => <li key={t}><Check size={13}/>{t}</li>)}</ul>
        <Btn cls={n==='Plus'?'':'ghost green'}>Välj {n}</Btn></article>)}
    </section>

    <section id="anlaggningar" className="wrap">
      <Head title="Våra anläggningar" link="Se alla anläggningar"/>
      <p className="sub">Utforska anslutna aktivitetsanläggningar i din närhet.</p>
      <div className="chips"><button><MapPin size={14}/>Stockholm <ChevronDown size={14}/></button><button className="on">Alla kategorier</button>{chips.map(([I,n]) => <button key={n}><I size={15}/>{n}</button>)}</div>
      <div className="places">{places.map(([tag,n,loc,r],i) => <article key={n}>
        <div className="pic"><img src={`/img/fac${i}.jpg`} alt={n}/><span className={`tag t${i}`}>{tag}</span><Heart className="fav" size={18}/></div>
        <h3>{n}</h3><p><MapPin size={12}/>{loc}</p><p><Star size={13} fill="#ffb800" color="#ffb800"/>{r}</p></article>)}
        <button className="next" aria-label="Nästa"><ArrowRight size={16}/></button></div>
    </section>

    <section id="omdomen" className="wrap">
      <Head title="Vad säger våra familjer?" link="Se fler berättelser"/>
      <div className="quotes">{quotes.map(([q,who],i) => <figure key={who} style={{backgroundImage:`url(/img/t${i}.jpg)`}}>
        <button aria-label="Spela video"><Play size={11} fill="#10234a"/></button><blockquote>”{q}”</blockquote><figcaption>{who}</figcaption></figure>)}</div>
    </section>

    <section className="cta"><img src="/img/cta.jpg" alt=""/><div><h2>Prova KidsPass gratis i 14 dagar!</h2><p>Upptäck hundratals aktiviteter – helt utan kostnad och utan bindningstid.</p></div><Btn cls="white">Starta gratis provperiod <ArrowRight size={14}/></Btn></section>

    <section id="appen" className="app">
      <img src="/img/phones.jpg" alt="KidsPass-appen"/>
      <div><h2>Ta med KidsPass överallt</h2><p>Boka, checka in och upptäck aktiviteter direkt i appen.</p>
        <a href="#" className="store"><small>Hämta i</small>App Store</a><a href="#" className="store"><small>Ladda ned på</small>Google Play</a></div>
      <ul>{appFeatures.map(([I,t]) => <li key={t}><I size={28}/>{t}</li>)}</ul>
    </section>

    <section className="partners"><h2>Vi samarbetar med Sveriges bästa aktivitetsföretag</h2>
      <div>{['JumpYard','Simhallen','Lekland','Tekniska museet','Solbacka Ridklubb','Kulturhuset'].map(n => <span key={n}>{n}</span>)}<span className="more">Och många fler!</span></div></section>

    <Footer />
  </main>;
}
