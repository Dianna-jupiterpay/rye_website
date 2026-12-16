import Placeholder from '../Placeholder/Placeholder';
import './LogoStrip.css';

interface LogoStripProps {
  /** Number of placeholder logos to render. */
  count?: number;
}

export default function LogoStrip({ count = 5 }: LogoStripProps) {
  return (
    <ul className="logo-strip" aria-label="Customer logos">
      {Array.from({ length: count }, (_, i) => (
        <li key={i} className="logo-strip__item">
          <Placeholder label={`Logo ${i + 1}`} ratio="3/1" outlined />
        </li>
      ))}
    </ul>
  );
}