import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import backdrop from '../../assets/DualPricing_3.png';
import './BuildProfile.css';

const LEFT = 44;
const RIGHT = 347;
const INPUT_HEIGHT = 38;

interface Field {
  label: string;
  x: number;
  y: number;
  width: number;
  /** Sample text. Leave out to keep the field empty. */
  value?: string;
  /** Matches a .bp-char--name typing time in the CSS. */
  name?: string;
  /** When the field lights up, in seconds. */
  at?: number;
}

/** Same fields, order and layout as the Add Customer screen. */
const FIELDS: Field[] = [
  { label: 'Customer #:', x: LEFT, y: 115, width: 592, value: '105', name: 'number', at: 0.4 },
  { label: 'First Name:', x: LEFT, y: 194, width: 289, value: 'Megan', name: 'first', at: 1 },
  { label: 'Last Name:', x: RIGHT, y: 194, width: 289, value: 'Hart', name: 'last', at: 1.6 },
  { label: 'Company:', x: LEFT, y: 272, width: 592 },
  { label: 'Phone:', x: LEFT, y: 351, width: 289, value: '(555) 555-0123', name: 'phone', at: 2.3 },
  { label: 'Address:', x: LEFT, y: 429, width: 592, value: '12 Harbor Street', name: 'address', at: 4 },
  { label: 'City:', x: LEFT, y: 508, width: 289, value: 'Boston', name: 'city', at: 4.8 },
  { label: 'State:', x: RIGHT, y: 508, width: 140, value: 'MA', name: 'state', at: 5.3 },
  { label: 'Zip:', x: 496, y: 508, width: 140, value: '02110', name: 'zip', at: 5.8 },
  { label: "Driver's License #:", x: LEFT, y: 586, width: 289 },
  { label: 'Loyalty Card #:', x: RIGHT, y: 586, width: 289, value: '100245', name: 'loyalty', at: 6.4 },
];
const CUSTOMER_TYPE = 'Regular';

const cssVars = (vars: Record<string, number>) => vars as CSSProperties;

/**
 * Looping "build the customer profile" graphic: the Add Customer screen.
 * All motion is CSS. The effect below only starts it on scroll into view
 * and pauses it off screen.
 */
export default function BuildProfile() {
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
      className="bp-graphic"
      viewBox="-30 -170 1060 1060"
      role="img"
      aria-label="The Add Customer screen in Rye being filled in for a new customer and saved"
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

      {/* Window, drawn in the screen's own pixel sizes and scaled up */}
      <g transform="translate(83 -140) scale(1.228)">
        <rect x="-5" y="4" width="690" height="820" rx="17" className="bp-shadow" />
        <rect width="680" height="814" rx="14" className="bp-page" />
        <text x="18" y="42" className="bp-title">Add Customer</text>
        <rect x="15" y="62" width="650" height="738" rx="9" className="bp-panel-shadow" />
        <rect x="16" y="60" width="648" height="736" rx="8" className="bp-panel" />

        {FIELDS.map(({ label, x, y, width, value, name, at }) => (
          <g key={label}>
            <text x={x} y={y - 10} className="bp-label">{label}</text>
            <rect x={x} y={y} width={width} height={INPUT_HEIGHT} rx="6" className="bp-input" />
            {value && (
              <>
                <rect x={x} y={y} width={width} height={INPUT_HEIGHT} rx="6" className="bp-focus" style={cssVars({ '--at': at ?? 0 })} />
                <text x={x + 13} y={y + 26} className="bp-value bp-filled">
                  {value.split('').map((char, i) => (
                    <tspan key={i} className={`bp-char bp-char--${name}`} style={cssVars({ '--i': i })}>
                      {char === ' ' ? '\u00a0' : char}
                    </tspan>
                  ))}
                </text>
              </>
            )}
          </g>
        ))}

        {/* Customer type */}
        <text x={RIGHT} y="341" className="bp-label">Customer Type:</text>
        <rect x={RIGHT} y="351" width="289" height={INPUT_HEIGHT} rx="6" className="bp-input" />
        <rect x={RIGHT} y="351" width="289" height={INPUT_HEIGHT} rx="6" className="bp-focus" style={cssVars({ '--at': 3.3 })} />
        <text x={RIGHT + 13} y="377" className="bp-value bp-pick-before">No type</text>
        <text x={RIGHT + 13} y="377" className="bp-value bp-pick">{CUSTOMER_TYPE}</text>
        <path d="M618 367L623.5 372.5L629 367" className="bp-chevron" />
        <g transform="translate(560 370)">
          <circle r="30" className="bp-tap" style={cssVars({ '--at': 3.4 })} />
        </g>

        {/* Checks OK */}
        <text x={LEFT} y="654" className="bp-label">Checks OK:</text>
        <rect x={LEFT} y="665" width="24" height="24" rx="4" className="bp-checkbox" />
        <text x="78" y="684" className="bp-value">No</text>

        {/* Footer */}
        <path d="M16 714H664V788A8 8 0 0 1 656 796H24A8 8 0 0 1 16 788Z" className="bp-footer" />
        <path d="M16 714H664" className="bp-line" />
        <rect x="436" y="731" width="108" height="48" rx="6" className="bp-cancel" />
        <text x="490" y="762" className="bp-button-text">Cancel</text>
        <rect x="553" y="731" width="97" height="48" rx="6" className="bp-save" />
        <rect x="553" y="731" width="97" height="48" rx="6" className="bp-save bp-save--ready bp-ready" />
        <text x="601.5" y="762" className="bp-button-text bp-button-text--save bp-unsaved">Save</text>
        <text x="601.5" y="762" className="bp-button-text bp-button-text--save bp-saved">Saved</text>
        <g transform="translate(601.5 755)">
          <circle r="36" className="bp-tap bp-tap--light" style={cssVars({ '--at': 7.9 })} />
        </g>
      </g>
    </svg>
  );
}
