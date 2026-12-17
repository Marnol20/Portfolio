import { useEffect, useState } from 'react';

const SECTION_IDS = ['home', 'projects', 'skills', 'credentials', 'contact'];

export default function ScrollControls() {
  const [scrollState, setScrollState] = useState({
    progress: 0,
    atTop: true,
    atBottom: false,
  });

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      setScrollState({
        progress,
        atTop: scrollTop <= 24,
        atBottom: docHeight > 0 && scrollTop >= docHeight - 24,
      });
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    updateScroll();

    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  const getScrollBehavior = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

  const getSectionOffsets = () => {
    const headerOffset = window.innerWidth <= 700 ? 68 : 84;
    return SECTION_IDS.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      return Math.max(0, el.getBoundingClientRect().top + window.scrollY - headerOffset);
    }).filter((offset) => offset !== null);
  };

  const handleScrollUp = () => {
    const behavior = getScrollBehavior();
    const currentY = window.scrollY;
    const offsets = getSectionOffsets();
    const previous = [...offsets].reverse().find((y) => y < currentY - 36);

    window.scrollTo({
      top: previous !== undefined ? previous : 0,
      behavior,
    });
  };

  const handleScrollDown = () => {
    const behavior = getScrollBehavior();
    const currentY = window.scrollY;
    const offsets = getSectionOffsets();
    const next = offsets.find((y) => y > currentY + 36);
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

    window.scrollTo({
      top: next !== undefined ? next : maxScroll,
      behavior,
    });
  };

  return (
    <div className="scroll-controls" role="navigation" aria-label="Page scroll controls">
      <button
        type="button"
        className="scroll-control-btn"
        onClick={handleScrollUp}
        disabled={scrollState.atTop}
        aria-label="Scroll up to previous section"
        title="Scroll up"
      >
        <span aria-hidden="true">↑</span>
      </button>

      <div className="scroll-progress-track" aria-hidden="true">
        <span
          className="scroll-progress-fill"
          style={{ transform: `scaleY(${Math.max(0.08, scrollState.progress)})` }}
        />
      </div>

      <button
        type="button"
        className="scroll-control-btn"
        onClick={handleScrollDown}
        disabled={scrollState.atBottom}
        aria-label="Scroll down to next section"
        title="Scroll down"
      >
        <span aria-hidden="true">↓</span>
      </button>
    </div>
  );
}
