import { useEffect, useMemo, useRef, useState } from 'react';
import { buildPreviewDoc } from '../utils/buildPreviewDoc';

const BASE_WIDTH = 1280;
const BASE_HEIGHT = 800;

/**
 * Renders a pixel-accurate, scaled live thumbnail of the actual standalone
 * HTML/CSS login template inside a lazy-mounted inert iframe.
 */
export default function TemplateThumbnail({ template, className = '' }) {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(0.32);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const srcDoc = useMemo(() => (visible ? buildPreviewDoc(template) : ''), [visible, template]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(width / BASE_WIDTH);
      }
    };

    updateScale();

    const resizeObserver = new ResizeObserver(updateScale);
    resizeObserver.observe(el);

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: '280px' }
    );
    io.observe(el);

    return () => {
      resizeObserver.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative aspect-[16/10] w-full overflow-hidden ${className}`}
      style={{ background: template.previewBackdrop }}
    >
      {/* Subtle branded loading backdrop */}
      {!loaded && (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 transition-opacity duration-300"
          style={{ background: template.previewBackdrop }}
        >
          <div className="h-2 w-16 rounded-full bg-white/30 animate-pulse" />
          <div className="h-2 w-24 rounded-full bg-white/20 animate-pulse" />
        </div>
      )}

      {visible && (
        <iframe
          title={`${template.name} preview thumbnail`}
          srcDoc={srcDoc}
          sandbox="allow-scripts"
          tabIndex={-1}
          loading="lazy"
          aria-hidden="true"
          onLoad={() => setLoaded(true)}
          className={`pointer-events-none absolute left-0 top-0 origin-top-left border-0 transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            width: `${BASE_WIDTH}px`,
            height: `${BASE_HEIGHT}px`,
            transform: `scale(${scale})`,
          }}
        />
      )}
    </div>
  );
}
