/**
 * Site-wide motion: the header's scrolled state, the sky that opens each page (sized to the
 * hero, with a gentle pointer parallax), quiet scroll reveals, the sunrise in the closing band
 * and the dependency graphs behind page heroes. Without JavaScript, or for visitors who prefer
 * reduced motion, the page stays still and fully visible.
 */

const root = document.documentElement;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const artDirected = '[data-why], [data-study]';

/* ---------- Header ---------- */
let scrolled = false;
const syncHeader = () => {
  const next = window.scrollY > 8;
  if (next === scrolled) return;
  scrolled = next;
  root.classList.toggle('is-scrolled', next);
};
syncHeader();
window.addEventListener('scroll', syncHeader, { passive: true });

/* ---------- The sky ends with the page's opening ---------- */
const sky = document.querySelector<HTMLElement>('.site-sky');
const heading = document.querySelector<HTMLElement>('main h1');
const isOpening = (element: Element) =>
  [...element.classList].some((name) => /(^|-)hero$/.test(name)) ||
  element.matches('.not-found, .thank-you-page');

let opening: HTMLElement | undefined;
for (let element = heading?.parentElement; element; element = element.parentElement) {
  if (element.tagName === 'MAIN') break;
  if (isOpening(element)) {
    opening = element;
    break;
  }
}

const skyEnd = () => {
  if (opening) return opening.getBoundingClientRect().bottom + window.scrollY;
  if (!heading) return window.innerHeight;
  // Pages without a hero box end the sky just below the heading and its introduction.
  const intro = heading.nextElementSibling ?? heading;
  return intro.getBoundingClientRect().bottom + window.scrollY + 160;
};

if (sky) {
  const syncSky = () => sky.style.setProperty('--sky-height', `${Math.round(skyEnd())}px`);
  syncSky();
  if ('ResizeObserver' in window) new ResizeObserver(syncSky).observe(opening ?? heading ?? sky);
  window.addEventListener('load', syncSky, { once: true });

  if (finePointer && !reduceMotion) {
    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let frame = 0;
    const step = () => {
      x += (targetX - x) * 0.06;
      y += (targetY - y) * 0.06;
      sky.style.setProperty('--sky-x', x.toFixed(4));
      sky.style.setProperty('--sky-y', y.toFixed(4));
      frame =
        Math.abs(targetX - x) + Math.abs(targetY - y) > 0.0005 ? requestAnimationFrame(step) : 0;
    };
    window.addEventListener(
      'pointermove',
      (event) => {
        if (window.scrollY > sky.offsetHeight) return;
        targetX = event.clientX / window.innerWidth - 0.5;
        targetY = event.clientY / window.innerHeight - 0.5;
        if (!frame) frame = requestAnimationFrame(step);
      },
      { passive: true },
    );
  }
}

/* ---------- Scroll reveals ---------- */
const isHero = (section: Element) =>
  section === document.querySelector('main section') || /hero/.test(section.className);

const collectRevealBlocks = () => {
  const blocks = new Set<HTMLElement>();
  document.querySelectorAll<HTMLElement>('main section .shell > *').forEach((child) => {
    const section = child.closest('section');
    if (!section || isHero(section) || child.closest(artDirected)) return;
    const position = getComputedStyle(child).position;
    if (position === 'absolute' || position === 'fixed' || position === 'sticky') return;
    blocks.add(child);
  });
  // Keep only the outermost block, so nothing rises twice.
  return [...blocks].filter((block) => {
    for (let parent = block.parentElement; parent; parent = parent.parentElement) {
      if (blocks.has(parent)) return false;
    }
    return true;
  });
};

if (!reduceMotion && 'IntersectionObserver' in window) {
  const blocks = collectRevealBlocks();
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const block = entry.target as HTMLElement;
        block.classList.add('is-in');
        observer.unobserve(block);
        window.setTimeout(() => block.removeAttribute('data-fx'), 800);
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -4% 0px' },
  );
  blocks.forEach((block) => {
    const rect = block.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94 && rect.bottom > 0) return;
    block.dataset.fx = '';
    observer.observe(block);
  });
  root.classList.add('fx-reveal');
}

/* ---------- The sunrise in the closing band ---------- */
const bands = document.querySelectorAll<HTMLElement>('.conversion-band__inner');
if (bands.length && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-lit');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.35 },
  );
  bands.forEach((band) => observer.observe(band));
} else {
  bands.forEach((band) => band.classList.add('is-lit'));
}

/* ---------- Dependency graphs behind page heroes ---------- */
const heroes = [
  ...document.querySelectorAll<HTMLElement>(
    '.page-hero, .sales-hero, .company-hero, .statement-hero, .jobs-hero, .detail-hero, .not-found, .thank-you-page',
  ),
].filter((hero) => !hero.closest(artDirected));
if (heroes.length) {
  void import('./graph').then(({ mountGraph }) => {
    heroes.forEach((hero) => {
      const headingElement = hero.querySelector('h1');
      const centered = headingElement
        ? getComputedStyle(headingElement).textAlign === 'center'
        : false;
      mountGraph(hero, { centered, still: reduceMotion });
    });
  });
}
