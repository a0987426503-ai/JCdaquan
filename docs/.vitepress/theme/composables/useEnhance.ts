export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export async function copyTextWithFallback(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // fall through to execCommand fallback
    }
  }

  if (typeof document === 'undefined') {
    return false;
  }

  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-9999px';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export function attachMouseGlow(): () => void {
  if (typeof window === 'undefined' || prefersReducedMotion()) {
    return () => {};
  }
  const supportsFine = window.matchMedia?.('(hover: hover) and (pointer: fine)')?.matches ?? false;
  if (!supportsFine) {
    return () => {};
  }

  const onMove = (ev: PointerEvent) => {
    const target = (ev.target as HTMLElement | null)?.closest?.('.indigotile-glow-surface') as HTMLElement | null;
    if (!target) return;
    const rect = target.getBoundingClientRect();
    target.style.setProperty('--mx', `${Math.round(ev.clientX - rect.left)}px`);
    target.style.setProperty('--my', `${Math.round(ev.clientY - rect.top)}px`);
  };

  document.addEventListener('pointermove', onMove, { passive: true });
  return () => document.removeEventListener('pointermove', onMove);
}

export function runSteppedReveal(): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {};
  }
  if (prefersReducedMotion()) {
    return () => {};
  }

  const nodes = Array.from(document.querySelectorAll<HTMLElement>('.indigotile-reveal'));
  if (nodes.length === 0) {
    return () => {};
  }

  document.documentElement.classList.add('indigotile-anim-ready');
  const viewportHeight = window.innerHeight || 800;
  const pending: HTMLElement[] = [];

  nodes.forEach((el, index) => {
    const rect = el.getBoundingClientRect();
    if (rect.top > viewportHeight * 0.94) {
      el.classList.add('indigotile-pending-reveal');
      el.style.transitionDelay = `${Math.min(index % 5, 4) * 55}ms`;
      pending.push(el);
    } else {
      el.classList.add('is-visible');
    }
  });

  if (pending.length === 0 || typeof IntersectionObserver === 'undefined') {
    pending.forEach((el) => {
      el.classList.remove('indigotile-pending-reveal');
      el.classList.add('is-visible');
    });
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          el.classList.remove('indigotile-pending-reveal');
          el.classList.add('is-visible');
          observer.unobserve(el);
        }
      });
    },
    { rootMargin: '0px 0px -40px 0px', threshold: 0.04 }
  );

  pending.forEach((el) => observer.observe(el));

  const safetyTimer = window.setTimeout(() => {
    pending.forEach((el) => {
      el.classList.remove('indigotile-pending-reveal');
      el.classList.add('is-visible');
    });
  }, 1400);

  return () => {
    observer.disconnect();
    window.clearTimeout(safetyTimer);
  };
}
