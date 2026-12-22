import { useEffect, useRef } from 'react';
import './TenderTypesGraphic.css';

/**
 * Looping "configure your tender types" graphic.
 * All motion is CSS. The effect below only starts it on scroll into view
 * and pauses it off screen.
 */
export default function TenderTypesGraphic() {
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
    <svg ref={ref} className="tt-graphic" viewBox="0 0 1000 760" role="img" aria-label="A point-of-sale terminal with its tender types being set up: a default tender, a custom tender and extra currencies">
      <ellipse cx="500" cy="744" rx="300" ry="12" className="tt-shadow"/>
      <path d="M420 590H580L598 712H402Z" className="tt-neck"/>
      <path d="M420 590H580L584 618H416Z" className="tt-neck-shade"/>
      <rect x="270" y="704" width="460" height="36" rx="16" className="tt-base"/>
      <path d="M288 707H712" className="tt-base-light"/>
      <rect x="44" y="14" width="912" height="592" rx="30" className="tt-body"/>
      <rect x="46" y="16" width="908" height="588" rx="28" className="tt-edge"/>
      <circle cx="500" cy="28" r="3.5" className="tt-cam"/>
      <circle cx="918" cy="592" r="3.5" className="tt-led"/>
      <rect x="70" y="42" width="860" height="538" rx="10" className="tt-screen"/>
      <path d="M70 92V52A10 10 0 0 1 80 42H920A10 10 0 0 1 930 52V92Z" className="tt-bar"/>
      <text x="94" y="76" className="tt-head">Tender</text>
      <path d="M890 59L906 75M906 59L890 75" className="tt-close"/>
      <g><rect x="94" y="116" width="280" height="62" rx="9" className="tt-row"/><g className="tt-icon" transform="translate(130 147) scale(1.3)"><rect x="-11" y="-7" width="22" height="14" rx="2"/><circle r="3.2"/></g><text x="160" y="155" className="tt-rowtext">Cash</text></g>
      <g><rect x="94" y="188" width="280" height="62" rx="9" className="tt-row"/><rect x="94" y="188" width="280" height="62" rx="9" className="tt-row-default tt-a"/><g className="tt-icon" transform="translate(130 219) scale(1.3)"><rect x="-11" y="-8" width="22" height="16" rx="2.5"/><path d="M-11 -3H11"/></g><text x="160" y="227" className="tt-rowtext">Card</text><g transform="translate(314 219)"><g className="tt-pop"><rect x="-48" y="-17" width="96" height="34" rx="17" className="tt-pill"/><text y="6.5" className="tt-pilltext">Default</text></g></g><g transform="translate(244 219)"><circle r="44" className="tt-tap tt-tap1"/></g></g>
      <g><rect x="94" y="260" width="280" height="62" rx="9" className="tt-row"/><g className="tt-icon" transform="translate(130 291) scale(1.3)"><path d="M-8 -10H8V10L4 7.5L0 10L-4 7.5L-8 10ZM-4 -4H4M-4 1H4"/></g><text x="160" y="299" className="tt-rowtext">Check</text></g>
      <g><rect x="94" y="332" width="280" height="62" rx="9" className="tt-row"/><g className="tt-icon" transform="translate(130 363) scale(1.3)"><path d="M-10 -4H10V9H-10ZM0 -4V9M0 -4C-8 -5 -6 -12 0 -4C6 -12 8 -5 0 -4"/></g><text x="160" y="371" className="tt-rowtext">Gift Card</text></g>
      <g><rect x="94" y="404" width="280" height="62" rx="9" className="tt-row"/><g className="tt-icon" transform="translate(130 435) scale(1.3)"><path d="M-10 -4L0 -10L10 -4ZM-6 -1V6M0 -1V6M6 -1V6M-10 9H10"/></g><text x="160" y="443" className="tt-rowtext">House</text></g>
      <g className="tt-empty"><rect x="95.5" y="477.5" width="277" height="59" rx="8" className="tt-slot"/><text x="234" y="514.5" className="tt-add">+ Add tender</text></g>
      <g className="tt-custom"><rect x="94" y="476" width="280" height="62" rx="9" className="tt-row-custom"/><g className="tt-icon" transform="translate(130 507) scale(1.3)"><path d="M-10 0L-4 -7H10V7H-4Z"/><circle cx="-4" r="1.2"/></g><text x="160" y="515" className="tt-rowtext"><tspan className="tt-ch tt-ch0">S</tspan><tspan className="tt-ch tt-ch1">t</tspan><tspan className="tt-ch tt-ch2">o</tspan><tspan className="tt-ch tt-ch3">r</tspan><tspan className="tt-ch tt-ch4">e</tspan><tspan className="tt-ch tt-ch5">&#160;</tspan><tspan className="tt-ch tt-ch6">C</tspan><tspan className="tt-ch tt-ch7">r</tspan><tspan className="tt-ch tt-ch8">e</tspan><tspan className="tt-ch tt-ch9">d</tspan><tspan className="tt-ch tt-ch10">i</tspan><tspan className="tt-ch tt-ch11">t</tspan></text></g>
      <g transform="translate(244 507)"><circle r="44" className="tt-tap tt-tap2"/></g>
      <rect x="404" y="116" width="502" height="74" rx="9" className="tt-amount"/>
      <text x="886" y="167" className="tt-total">$23.00</text>
      <text x="906" y="217" className="tt-due">Due: $23.00</text><text x="906" y="241" className="tt-due">Remaining: $0.00</text>
      <g transform="translate(442 220)"><g className="tt-chip0"><rect x="-38" y="-18" width="76" height="36" rx="18" className="tt-chip-on"/><text y="6.5" className="tt-chiptext">USD</text></g></g>
      <g className="tt-empty2"><rect x="491.5" y="203.5" width="159" height="33" rx="16.5" className="tt-slot"/><text x="571" y="226" className="tt-add tt-add-sm">+ Currency</text></g>
      <g transform="translate(528 220)"><g className="tt-chip1"><rect x="-38" y="-18" width="76" height="36" rx="18" className="tt-chip-on"/><text y="6.5" className="tt-chiptext">EUR</text></g></g>
      <g transform="translate(614 220)"><g className="tt-chip2"><rect x="-38" y="-18" width="76" height="36" rx="18" className="tt-chip-on"/><text y="6.5" className="tt-chiptext">GBP</text></g></g>
      <g transform="translate(571 220)"><circle r="44" className="tt-tap tt-tap3"/></g>
      <g><rect x="404" y="256" width="160" height="42" rx="8" className="tt-row"/><text x="484" y="284.5" className="tt-quick">$5</text></g>
      <g><rect x="575" y="256" width="160" height="42" rx="8" className="tt-row"/><text x="655" y="284.5" className="tt-quick">$10</text></g>
      <g><rect x="746" y="256" width="160" height="42" rx="8" className="tt-row"/><text x="826" y="284.5" className="tt-quick">$20</text></g>
      <g><rect x="404" y="308" width="160" height="50" rx="8" className="tt-key"/><text x="484" y="341.5" className="tt-keytext">1</text></g>
      <g><rect x="575" y="308" width="160" height="50" rx="8" className="tt-key"/><text x="655" y="341.5" className="tt-keytext">2</text></g>
      <g><rect x="746" y="308" width="160" height="50" rx="8" className="tt-key"/><text x="826" y="341.5" className="tt-keytext">3</text></g>
      <g><rect x="404" y="366" width="160" height="50" rx="8" className="tt-key"/><text x="484" y="399.5" className="tt-keytext">4</text></g>
      <g><rect x="575" y="366" width="160" height="50" rx="8" className="tt-key"/><text x="655" y="399.5" className="tt-keytext">5</text></g>
      <g><rect x="746" y="366" width="160" height="50" rx="8" className="tt-key"/><text x="826" y="399.5" className="tt-keytext">6</text></g>
      <g><rect x="404" y="424" width="160" height="50" rx="8" className="tt-key"/><text x="484" y="457.5" className="tt-keytext">7</text></g>
      <g><rect x="575" y="424" width="160" height="50" rx="8" className="tt-key"/><text x="655" y="457.5" className="tt-keytext">8</text></g>
      <g><rect x="746" y="424" width="160" height="50" rx="8" className="tt-key"/><text x="826" y="457.5" className="tt-keytext">9</text></g>
      <g><rect x="404" y="482" width="160" height="56" rx="8" className="tt-key"/><text x="484" y="518.5" className="tt-keytext">.</text></g>
      <g><rect x="575" y="482" width="160" height="56" rx="8" className="tt-key"/><text x="655" y="518.5" className="tt-keytext">0</text></g>
      <g><rect x="746" y="482" width="160" height="56" rx="8" className="tt-key"/><text x="826" y="518.5" className="tt-keytext">00</text></g>
    </svg>
  );
}