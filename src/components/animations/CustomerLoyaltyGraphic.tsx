import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import backdrop from '../../assets/DualPricing_3.png';
import './CustomerLoyaltyGraphic.css';

/** Sample customers. Everyone's balance is set to NEW_BALANCE. */
const CUSTOMERS = [
  { name: 'HART, MEGAN', points: '40' },
  { name: 'RIVERA, LUIS', points: '65' },
  { name: 'COLE, DENISE', points: '20' },
  { name: 'NGUYEN, PAUL', points: '80' },
];
const NEW_BALANCE = '100';

const ROW_TOP = 264;
const ROW_HEIGHT = 79;

/** Staggers each item's animation. */
const stagger = (i: number) => ({ '--i': i }) as CSSProperties;

/**
 * Looping customer loyalty graphic: rewarding regulars with points.
 * All motion is CSS. The effect below only starts it on scroll into view
 * and pauses it off screen.
 */
export default function CustomerLoyaltyGraphic() {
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
      className="cl-graphic"
      viewBox="-30 -170 1060 1060"
      role="img"
      aria-label="A point-of-sale terminal setting the loyalty points balance for four customers at once"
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
      <ellipse cx="500" cy="705" rx="300" ry="9" className="cl-shadow" />
      <path d="M420 590H580L592 680H408Z" className="cl-neck" />
      <path d="M420 590H580L584 618H416Z" className="cl-neck-shade" />
      <rect x="270" y="672" width="460" height="34" rx="16" className="cl-base" />
      <path d="M288 675H712" className="cl-base-light" />
      <rect x="44" y="14" width="912" height="592" rx="30" className="cl-body" />
      <rect x="46" y="16" width="908" height="588" rx="28" className="cl-edge" />
      <circle cx="500" cy="28" r="3.5" className="cl-cam" />
      <circle cx="918" cy="592" r="3.5" className="cl-led" />

      {/* Screen header */}
      <rect x="70" y="42" width="860" height="538" rx="10" className="cl-screen" />
      <path d="M70 100V52A10 10 0 0 1 80 42H920A10 10 0 0 1 930 52V100Z" className="cl-bar" />
      <path d="M97 59H113L131 75A4 4 0 0 1 131 80L121 90A4 4 0 0 1 116 90L97 73Z" className="cl-icon" />
      <path d="M116 84L109 77A4 4 0 0 1 115 72L116 73L117 72A4 4 0 0 1 123 77Z" className="cl-heart" />
      <text x="146" y="82" className="cl-title">Frequent Buyer Utility</text>
      <path d="M889 62L907 80M907 62L889 80" className="cl-close" />

      {/* Action row */}
      <circle cx="108" cy="156" r="13" className="cl-radio" />
      <circle cx="108" cy="156" r="6.5" className="cl-radio-dot" />
      <text x="133" y="166" className="cl-text">Set balance to</text>
      <rect x="342" y="128" width="104" height="56" rx="9" className="cl-input" />
      <text x="360" y="167" className="cl-input-text">
        {NEW_BALANCE.split('').map((digit, i) => (
          <tspan key={i} className="cl-digit" style={stagger(i * 2)}>{digit}</tspan>
        ))}
      </text>
      <text x="460" y="166" className="cl-text">points</text>
      <g className="cl-apply">
        <rect x="576" y="126" width="330" height="60" rx="10" className="cl-button" />
        <text x="741" y="166" className="cl-button-text">Apply to {CUSTOMERS.length} customers</text>
      </g>
      <g className="cl-applied">
        <rect x="576" y="126" width="330" height="60" rx="10" className="cl-button cl-button--done" />
        <path d="M622 156L630 164L645 147" className="cl-tick" />
        <text x="760" y="166" className="cl-button-text">Points updated</text>
      </g>
      <g transform="translate(741 156)">
        <circle r="50" className="cl-tap" />
      </g>

      {/* Customer table */}
      <rect x="70" y="212" width="860" height="52" className="cl-thead" />
      <rect x="94" y="223" width="30" height="30" rx="6" className="cl-check cl-check--head" />
      <path d="M102 238L107 243L117 232" className="cl-tick" />
      <text x="148" y="248" className="cl-th">Customer</text>
      <text x="640" y="248" className="cl-th cl-end">Points</text>
      <text x="906" y="248" className="cl-th cl-end">New Points</text>

      {CUSTOMERS.map((customer, i) => {
        const top = ROW_TOP + i * ROW_HEIGHT;
        const mid = top + ROW_HEIGHT / 2;
        return (
          <g key={customer.name}>
            {i > 0 && <path d={`M70 ${top}H930`} className="cl-line" />}
            <rect x="94" y={mid - 15} width="30" height="30" rx="6" className="cl-check" />
            <path d={`M102 ${mid}L107 ${mid + 5}L117 ${mid - 6}`} className="cl-tick" />
            <text x="148" y={mid + 10} className="cl-name">{customer.name}</text>
            <text x="598" y={mid + 11} className="cl-points cl-old" style={stagger(i)}>{customer.points}</text>
            <g transform={`translate(598 ${mid})`}>
              <g className="cl-done" style={stagger(i)}>
                <rect x="-50" y="-25" width="100" height="50" rx="25" className="cl-pill" />
                <text y="11" className="cl-points cl-points--done">{NEW_BALANCE}</text>
              </g>
            </g>
            <text x="834" y={mid + 11} className="cl-points cl-points--new cl-preview" style={stagger(i)}>{NEW_BALANCE}</text>
          </g>
        );
      })}
    </svg>
  );
}
