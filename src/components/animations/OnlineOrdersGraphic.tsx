import { useEffect, useRef } from 'react';
import './OnlineOrdersGraphic.css';

/**
 * Looping "take every sale the same way" graphic.
 * All motion is CSS. The effect below only starts it on scroll into view
 * and pauses it off screen.
 */
export default function OnlineOrdersGraphic() {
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
    <svg ref={ref} className="oo-graphic" viewBox="30 4 940 712" role="img" aria-label="A point-of-sale terminal receiving a new online order with its online payment already applied, and a receipt printing">
      <defs><clipPath id="oo-paper-clip"><rect x="740" y="470" width="200" height="176"/></clipPath><clipPath id="oo-screen-clip"><rect x="70" y="42" width="860" height="538" rx="10"/></clipPath></defs>
      <ellipse cx="600" cy="705" rx="360" ry="9" className="oo-shadow"/>
      <path d="M420 590H580L592 680H408Z" className="oo-neck"/>
      <path d="M420 590H580L584 618H416Z" className="oo-neck-shade"/>
      <rect x="262" y="672" width="430" height="34" rx="16" className="oo-base"/>
      <path d="M280 675H674" className="oo-base-light"/>
      <rect x="44" y="14" width="912" height="592" rx="30" className="oo-body"/>
      <rect x="46" y="16" width="908" height="588" rx="28" className="oo-edge"/>
      <circle cx="500" cy="28" r="3.5" className="oo-cam"/>
      <g clipPath="url(#oo-screen-clip)">
      <rect x="70" y="42" width="860" height="538" rx="0" className="oo-screen"/>
      <path d="M70 42H930V100H70Z" className="oo-bar"/>
      <g className="oo-icon oo-title-icon" transform="translate(107 71) scale(1.35)"><path d="M-8 -10H8V10L4 7.5L0 10L-4 7.5L-8 10ZM-4 -4H4M-4 1H4"/></g><text x="130" y="82" className="oo-head">Online Sales</text>
      <g transform="translate(884 58) scale(1.25)"><g className="oo-bell"><path d="M-12 18C-8 14 -9 9 -9 4A9 9 0 0 1 9 4C9 9 8 14 12 18Z"/><path d="M-3.5 23A4 4 0 0 0 3.5 23"/></g></g>
      <g transform="translate(898 60) scale(1.25)"><g className="oo-badge"><circle r="10" className="oo-badge-dot"/><text y="5" className="oo-badge-text">1</text></g></g>
      <g className="oo-view-pending">
      <g className="oo-new"><rect x="70" y="260" width="860" height="80" className="oo-rownew"/><text x="94" y="311" className="oo-order">WEB1001</text><text x="300" y="311" className="oo-cell">Delivery</text><text x="652" y="311" className="oo-cell oo-end">$49.50</text><rect x="739" y="275" width="166" height="50" rx="9" className="oo-btn"/><text x="822" y="309" className="oo-btntext">Load</text><g transform="translate(822 300)"><circle r="46" className="oo-tap oo-tap-load"/></g><path d="M70 340H930" className="oo-line"/></g>
      <g className="oo-rows"><text x="94" y="391" className="oo-order">WEB1000</text><text x="300" y="391" className="oo-cell">Pickup</text><text x="652" y="391" className="oo-cell oo-end">$86.25</text><rect x="739" y="355" width="166" height="50" rx="9" className="oo-btn"/><text x="822" y="389" className="oo-btntext">Load</text><path d="M70 420H930" className="oo-line"/><text x="94" y="471" className="oo-order">WEB0999</text><text x="300" y="471" className="oo-cell">Delivery</text><text x="652" y="471" className="oo-cell oo-end">$27.50</text><rect x="739" y="435" width="166" height="50" rx="9" className="oo-btn"/><text x="822" y="469" className="oo-btntext">Load</text><path d="M70 500H930" className="oo-line"/></g>
      <rect x="70" y="208" width="860" height="52" className="oo-thead"/><text x="94" y="243" className="oo-th">Order</text><text x="300" y="243" className="oo-th">Type</text><text x="652" y="243" className="oo-th oo-end">Total</text><text x="739" y="243" className="oo-th">Actions</text>
      <rect x="94" y="124" width="342" height="60" rx="11" className="oo-tabs"/><rect x="99" y="129" width="198" height="50" rx="8" className="oo-tab-on"/><text x="114" y="163" className="oo-tabtext oo-tabtext-on">Pending</text><rect x="240" y="137" width="44" height="34" rx="17" className="oo-count oo-count-on"/><g className="oo-before"><text x="262" y="162" className="oo-counttext oo-counttext-on">2</text></g><g className="oo-after"><text x="262" y="162" className="oo-counttext oo-counttext-on">3</text></g><text x="365" y="163" className="oo-tabtext oo-mid">Posted</text>
      </g>
      <g className="oo-view-posted">
      <rect x="70" y="100" width="860" height="480" className="oo-screen"/>
      <rect x="70" y="260" width="860" height="80" className="oo-rownew"/><text x="94" y="311" className="oo-order">WEB1001</text><text x="300" y="311" className="oo-cell">Delivery</text><g transform="translate(570 300)"><g className="oo-tender"><rect x="-98" y="-25" width="196" height="50" rx="25" className="oo-ok"/><path d="M-78 0L-70 8L-55 -8" className="oo-tick"/></g></g><text x="652" y="311" className="oo-cell oo-end oo-bold">$49.50</text><rect x="739" y="275" width="166" height="50" rx="9" className="oo-btn"/><g className="oo-icon" transform="translate(766 300) scale(1.25)"><path d="M-8 -10H8V10L4 7.5L0 10L-4 7.5L-8 10ZM-4 -4H4M-4 1H4"/></g><text x="842" y="309" className="oo-btntext">Receipt</text><g transform="translate(822 300)"><circle r="46" className="oo-tap oo-tap-receipt"/></g><path d="M70 340H930" className="oo-line"/>
      <text x="94" y="391" className="oo-order">WEB0998</text><text x="300" y="391" className="oo-cell">Delivery</text><text x="652" y="391" className="oo-cell oo-end">$36.50</text><rect x="739" y="355" width="166" height="50" rx="9" className="oo-btn"/><g className="oo-icon" transform="translate(766 380) scale(1.25)"><path d="M-8 -10H8V10L4 7.5L0 10L-4 7.5L-8 10ZM-4 -4H4M-4 1H4"/></g><text x="842" y="389" className="oo-btntext">Receipt</text><path d="M70 420H930" className="oo-line"/>
      <text x="94" y="471" className="oo-order">WEB0997</text><text x="300" y="471" className="oo-cell">Pickup</text><text x="652" y="471" className="oo-cell oo-end">$32.00</text><rect x="739" y="435" width="166" height="50" rx="9" className="oo-btn"/><g className="oo-icon" transform="translate(766 460) scale(1.25)"><path d="M-8 -10H8V10L4 7.5L0 10L-4 7.5L-8 10ZM-4 -4H4M-4 1H4"/></g><text x="842" y="469" className="oo-btntext">Receipt</text><path d="M70 500H930" className="oo-line"/>
      <text x="94" y="551" className="oo-order">WEB0996</text><text x="300" y="551" className="oo-cell">Delivery</text><text x="652" y="551" className="oo-cell oo-end">$54.00</text><rect x="739" y="515" width="166" height="50" rx="9" className="oo-btn"/><g className="oo-icon" transform="translate(766 540) scale(1.25)"><path d="M-8 -10H8V10L4 7.5L0 10L-4 7.5L-8 10ZM-4 -4H4M-4 1H4"/></g><text x="842" y="549" className="oo-btntext">Receipt</text><path d="M70 580H930" className="oo-line"/>
      <rect x="70" y="208" width="860" height="52" className="oo-thead"/><text x="94" y="243" className="oo-th">Order</text><text x="300" y="243" className="oo-th">Type</text><text x="652" y="243" className="oo-th oo-end">Paid online</text><text x="739" y="243" className="oo-th">Actions</text>
      <rect x="94" y="124" width="342" height="60" rx="11" className="oo-tabs"/><rect x="299" y="129" width="132" height="50" rx="8" className="oo-tab-on"/><text x="114" y="163" className="oo-tabtext">Pending</text><rect x="240" y="137" width="44" height="34" rx="17" className="oo-count"/><text x="262" y="162" className="oo-counttext">2</text><text x="365" y="163" className="oo-tabtext oo-mid oo-tabtext-on">Posted</text>
      </g>
      <g className="oo-toast oo-toast1"><rect x="452" y="107" width="460" height="94" rx="16" className="oo-toast-card"/><circle cx="501" cy="154" r="30" className="oo-toast-dot"/><g transform="translate(501 154) scale(1.2) translate(-545 -148)"><path d="M533 142H557L554 162H536ZM539 142C539 131 551 131 551 142" className="oo-toast-icon"/></g><text x="548" y="149" className="oo-toast-title">New online order</text><text x="548" y="181" className="oo-toast-sub">WEB1001, delivery</text></g>
      <g className="oo-toast oo-toast2"><rect x="452" y="107" width="460" height="94" rx="16" className="oo-toast-card"/><circle cx="501" cy="154" r="30" className="oo-toast-dot"/><g transform="translate(501 154) scale(1.2) translate(-545 -148)"><path d="M534 149L542 157L557 140" className="oo-toast-icon"/></g><text x="548" y="149" className="oo-toast-title">Tender applied</text><text x="548" y="181" className="oo-toast-sub">WEB1001 paid online</text></g>
      </g>
      <g transform="translate(950 706) scale(1.15) translate(-950 -740)">
      <g clipPath="url(#oo-paper-clip)"><g className="oo-paper"><path d="M762 499L772.5 493L783 499L793.5 493L804 499L814.5 493L825 499L835.5 493L846 499L856.5 493L867 499L877.5 493L888 499L898.5 493L909 499L919.5 493L930 499V660H762Z" className="oo-paper-sheet"/><text x="846" y="526" className="oo-r-head">WEB1001</text><path d="M776 537H916" className="oo-r-dash"/><text x="776" y="562" className="oo-r">3 items</text><text x="916" y="562" className="oo-r oo-end">49.50</text><text x="776" y="588" className="oo-r oo-bold">Total</text><text x="916" y="588" className="oo-r oo-bold oo-end">$49.50</text><text x="776" y="614" className="oo-r">Paid</text><text x="916" y="614" className="oo-r oo-end">Online</text></g></g>
      <rect x="742" y="634" width="208" height="106" rx="18" className="oo-body"/>
      <rect x="744" y="636" width="204" height="102" rx="16" className="oo-edge"/>
      <rect x="758" y="641" width="176" height="9" rx="4.5" className="oo-slot"/>
      <path d="M762 684H930" className="oo-seam"/>
      <circle cx="918" cy="712" r="5" className="oo-led"/>
      </g>
    </svg>
  );
}
