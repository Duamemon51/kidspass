import { ArrowRight, Smile } from 'lucide-react';

const nav = [
  ['Upptäck', 'upptack'],
  ['Anläggningar', 'anlaggningar'],
  ['Medlemskap', 'medlemskap'],
  ['Så fungerar det', 'appen'],
  ['Omdömen', 'omdomen'],
  ['Vanliga frågor', 'footer'],
  ['Om oss', 'footer'],
] as const;

export const Logo = () => (
  <a className="logo" href="#">
    <Smile />
    KidsPass.
  </a>
);

export default function Header() {
  return (
    <header>
      <Logo />
      <nav>
        {nav.map(([label, href]) => (
          <a key={label} href={`#${href}`}>
            {label}
          </a>
        ))}
      </nav>
      <a href="#medlemskap" className="btn">
        Bli medlem <ArrowRight size={14} />
      </a>
    </header>
  );
}
