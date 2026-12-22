import { useEffect, useRef } from 'react';
import type { CSSProperties, ReactNode, RefObject } from 'react';
import backdrop from '../../assets/DualPricing_3.png';
import './Giftcard.css';

const BALANCE = '$50.00';
const STORES = ['Store 1', 'Store 2', 'Store 3'];

/** One path per store, drawn from the gift card up to the store. */
const STORE_X = [150, 500, 850];
const PATHS = [
  'M390 500C390 340 150 370 150 192',
  'M500 500V192',
  'M610 500C610 340 850 370 850 192',
];

const stagger = (i: number) => ({ '--i': i }) as CSSProperties;

/** Starts the CSS animation on scroll into view and pauses it off screen. */
function usePlayInView(ref: RefObject<SVGSVGElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => el.classList.toggle('is-playing', entry.isIntersecting),
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
}

/** Square frame with the gradient, shared by both graphics. */
function Frame({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<SVGSVGElement>(null);
  usePlayInView(ref);

  return (
    <svg ref={ref} className="gc-graphic" viewBox="-30 -170 1060 1060" role="img" aria-label={label}>
      {/* Turned so the orange sits on the left, like the other cards */}
      <image
        href={backdrop}
        x="-30"
        y="-170"
        width="1060"
        height="1060"
        preserveAspectRatio="xMidYMid slice"
        transform="rotate(-90 500 360)"
      />
      {children}
    </svg>
  );
}

/** The gift card itself, 640 x 400. Used by both graphics so they always match. */
function CardArt({ balance }: { balance: ReactNode }) {
  return (
    <>
      <rect x="6" y="16" width="640" height="400" rx="34" className="gc-shadow" />
      <rect width="640" height="400" rx="34" className="gc-card" />

      {/* Ribbon and bow */}
      <rect x="524" width="44" height="400" className="gc-ribbon" />
      <rect y="206" width="640" height="44" className="gc-ribbon" />
      <path d="M546 228C500 150 420 160 432 206C440 238 500 240 546 228Z" className="gc-bow" />
      <path d="M546 228C592 150 648 160 628 206C616 238 580 240 546 228Z" className="gc-bow" />
      <path d="M540 236L494 306L522 302L534 326L560 244Z" className="gc-bow" />
      <path d="M552 236L598 306L570 302L558 326L532 244Z" className="gc-bow" />
      <rect x="522" y="204" width="48" height="48" rx="14" className="gc-knot" />

      {/* Brand: swap this text for the Rye logo */}
      <text x="44" y="112" className="gc-brand">Rye</text>
      <text x="46" y="168" className="gc-name">Gift Card</text>

      {balance}
    </>
  );
}

function Tick() {
  return <path d="M-11 1L-3 9L12 -8" className="gc-tick" />;
}

/** Graphic 1: a Rye gift card being loaded and activated. */
export function GiftCard() {
  return (
    <Frame label={`A Rye gift card loaded with ${BALANCE} and activated`}>
      <g transform="translate(500 330) rotate(-4) scale(1.3) translate(-320 -200)">
        <g className="gc-float">
          <CardArt
            balance={
              <>
                <text x="46" y="340" className="gc-balance gc-load-0">$0.00</text>
                <text x="46" y="340" className="gc-balance gc-load-1">$25.00</text>
                <text x="46" y="340" className="gc-balance gc-load-2">{BALANCE}</text>
              </>
            }
          />
        </g>
      </g>
      <g transform="translate(500 740)">
        <g className="gc-activated">
          <rect x="-160" y="-42" width="320" height="84" rx="42" className="gc-pill" />
          <g transform="translate(-104 0) scale(1.4)">
            <Tick />
          </g>
          <text x="26" y="14" className="gc-pill-text">Activated</text>
        </g>
      </g>
    </Frame>
  );
}

/** Graphic 2: the same card connected to three stores. */
export function GiftCardStores() {
  return (
    <Frame label="One Rye gift card connected by dashed lines to three separate stores">
      {/* Paths */}
      {PATHS.map((d, i) => (
        <g key={d}>
          <path d={d} className="gc-path" style={stagger(i)} />
          <circle cx={STORE_X[i]} cy="192" r="11" className="gc-node" />
        </g>
      ))}

      {/* Stores */}
      {STORES.map((name, i) => (
        <g key={name} transform={`translate(${STORE_X[i]} -86)`}>
          <rect x="-136" y="8" width="284" height="266" rx="12" className="gc-shadow" />
          <rect x="-142" width="284" height="266" rx="12" className="gc-wall" />
          <path d="M-142 66V12A12 12 0 0 1 -130 0H130A12 12 0 0 1 142 12V66Z" className="gc-sign" />
          <text y="45" className="gc-store-name">{name}</text>

          {/* Awning */}
          {[0, 1, 2, 3, 4, 5].map((n) => (
            <path
              key={n}
              d={`M${-150 + n * 50} 66H${-100 + n * 50}V98A25 25 0 0 1 ${-150 + n * 50} 98Z`}
              className={n % 2 ? 'gc-awning gc-awning--light' : 'gc-awning'}
            />
          ))}

          {/* Window with bottles, and door */}
          <rect x="-118" y="146" width="134" height="88" rx="6" className="gc-glass" />
          {[-92, -52, -12].map((x) => (
            <path key={x} d={`M${x - 5} 162H${x + 5}V180L${x + 12} 192V230H${x - 12}V192L${x - 5} 180Z`} className="gc-bottle" />
          ))}
          <path d="M40 266V152A6 6 0 0 1 46 146H112A6 6 0 0 1 118 152V266Z" className="gc-door" />
          <circle cx="56" cy="210" r="5" className="gc-handle" />

          {/* Connected badge */}
          <g transform="translate(134 6)">
            <g className="gc-connected" style={stagger(i)}>
              <circle r="29" className="gc-badge" />
              <Tick />
            </g>
          </g>
        </g>
      ))}

      {/* Gift card */}
      <g transform="translate(244 500) scale(.8)">
        <CardArt balance={<text x="46" y="340" className="gc-balance">{BALANCE}</text>} />
      </g>
      {[390, 500, 610].map((x) => (
        <circle key={x} cx={x} cy="500" r="11" className="gc-node" />
      ))}
    </Frame>
  );
}
