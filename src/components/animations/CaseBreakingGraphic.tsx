import { useLayoutEffect, useRef, useState } from 'react';
import './CaseBreakingGraphic.css';

const PANEL_WIDTH = 383;
const assetPath = `${import.meta.env.BASE_URL}case-breaking/`;

export default function CaseBreakingGraphic() {
  const panelRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    const fit = () => setScale(panel.getBoundingClientRect().width / PANEL_WIDTH);
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(panel);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="case-breaking-graphic">
      <img
        className="case-breaking-graphic__image"
        src={`${assetPath}background.webp`}
        width={1200}
        height={599}
        alt="RyePOS product list showing cost and pricing settings"
      />
      <div className="case-breaking-graphic__panel" ref={panelRef}>
        <iframe
          className="case-breaking-graphic__iframe"
          src={`${assetPath}case-breaking.html`}
          title="Interactive case-breaking pricing animation"
          sandbox="allow-scripts"
          style={{ transform: `scale(${scale})` }}
        />
      </div>
    </div>
  );
}
