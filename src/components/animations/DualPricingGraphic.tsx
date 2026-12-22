import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import backdrop from '../../assets/DualPricing_3.png';
import './DualPricingGraphic.css';

/** card = regular price, cash = price after the cash discount. */
const ROWS = [
  { label: 'Subtotal', card: '10.00', cash: '9.60' },
  { label: 'Taxes', card: '0.00', cash: '0.00' },
  { label: 'Deposit', card: '0.00', cash: '0.00' },
  { label: 'Returns', card: '0.00', cash: '0.00' },
];
const TOTAL = { card: '$10.00', cash: '$9.60' };

const ROW_TOP = 164;
const ROW_HEIGHT = 74;

/** Staggers each row's animation. */
const stagger = (i: number) => ({ '--i': i }) as CSSProperties;

/**
 * Looping dual pricing graphic: cash and card totals side by side.
 * All motion is CSS. The effect below only starts it on scroll into view
 * and pauses it off screen.
 */
export default function DualPricingGraphic() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => el.classList.toggle('is-playing', entry.isIntersecting),
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      className="dp-graphic"
      viewBox="-30 -170 1060 1060"
      role="img"
      aria-label="A point-of-sale terminal showing cash and card totals side by side: $9.60 cash, $10.00 card"
    >
      {/* Backdrop: turned so the orange sits on the left, like the photo cards */}
      <image
        href={backdrop}
        x="-30"
        y="-170"
        width="1060"
        height="1060"
        preserveAspectRatio="xMidYMid slice"
        transform="rotate(-90 500 360)"
      />

      {/* Terminal */}
      <ellipse cx="500" cy="705" rx="300" ry="9" className="dp-shadow" />
      <path d="M420 590H580L592 680H408Z" className="dp-neck" />
      <path d="M420 590H580L584 618H416Z" className="dp-neck-shade" />
      <rect x="270" y="672" width="460" height="34" rx="16" className="dp-base" />
      <path d="M288 675H712" className="dp-base-light" />
      <rect x="44" y="14" width="912" height="592" rx="30" className="dp-body" />
      <rect x="46" y="16" width="908" height="588" rx="28" className="dp-edge" />
      <circle cx="500" cy="28" r="3.5" className="dp-cam" />
      <circle cx="918" cy="592" r="3.5" className="dp-led" />

      {/* Screen */}
      <rect x="70" y="42" width="860" height="538" rx="10" className="dp-screen" />
      <path d="M70 100V52A10 10 0 0 1 80 42H920A10 10 0 0 1 930 52V100Z" className="dp-bar" />
      <text x="100" y="82" className="dp-title">Checkout</text>
      <rect x="70" y="100" width="860" height="64" className="dp-thead" />
      <text x="620" y="143" className="dp-th">Cash</text>
      <text x="890" y="143" className="dp-th">Card</text>

      {ROWS.map((row, i) => {
        const top = ROW_TOP + i * ROW_HEIGHT;
        const y = top + 49;
        return (
          <g key={row.label}>
            <path d={`M70 ${top + ROW_HEIGHT}H930`} className="dp-line" />
            <g className="dp-row" style={stagger(i)}>
              <text x="100" y={y} className="dp-label">{row.label}</text>
              <text x="620" y={y} className="dp-value dp-before">{row.card}</text>
              <text x="620" y={y} className="dp-value dp-value--after dp-after">{row.cash}</text>
              <text x="890" y={y} className="dp-value">{row.card}</text>
            </g>
          </g>
        );
      })}

      {/* Total */}
      <path d="M70 460H930V570A10 10 0 0 1 920 580H80A10 10 0 0 1 70 570Z" className="dp-total-bg" />
      <g className="dp-row" style={stagger(ROWS.length)}>
        <text x="100" y="536" className="dp-label dp-label--total">Total</text>
        <text x="620" y="538" className="dp-value dp-value--total dp-before">{TOTAL.card}</text>
        <g className="dp-after">
          <rect x="452" y="480" width="194" height="80" rx="40" className="dp-total-pill" />
          <text x="620" y="538" className="dp-value dp-value--total">{TOTAL.cash}</text>
        </g>
        <text x="890" y="538" className="dp-value dp-value--total">{TOTAL.card}</text>
      </g>
    </svg>
  );
}