import { Facebook, Instagram, Music, Youtube } from 'lucide-react';
import { Logo } from './Header';

const cols: string[][] = [
  ['Snabblänkar', 'Upptäck aktiviteter', 'Anläggningar', 'Medlemskap', 'Så fungerar det', 'Omdömen'],
  ['Om KidsPass', 'Om oss', 'Press', 'Karriär', 'Kontakt'],
  ['Hjälp', 'Vanliga frågor', 'Villkor', 'Integritetspolicy', 'Cookies'],
];

export default function Footer() {
  return (
    <footer id="footer">
      <div>
        <Logo />
        <p>Mer lek. Mer lärande.<br />Mer rörelse. För hela familjen.</p>
      </div>
      {cols.map(([title, ...links]) => (
        <div key={title}>
          <h4>{title}</h4>
          {links.map((label) => <a key={label} href="#">{label}</a>)}
        </div>
      ))}
      <div>
        <h4>Följ oss</h4>
        <p className="social"><Instagram /><Music /><Facebook /><Youtube /></p>
      </div>
    </footer>
  );
}
