/**
 * Site-wide motion: the header's scrolled state, the sky's pointer parallax, pointer light on
 * cards, scroll reveals, the sunrise in the closing band and the dependency graphs behind page
 * heroes. Without JavaScript, or for visitors who prefer reduced motion, the page stays still
 * and fully visible.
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

/* ---------- Sky parallax ---------- */
const sky = document.querySelector<HTMLElement>('.site-sky');
if (sky && finePointer && !reduceMotion) {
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
      targetX = event.clientX / window.innerWidth - 0.5;
      targetY = event.clientY / window.innerHeight - 0.5;
      if (!frame) frame = requestAnimationFrame(step);
    },
    { passive: true },
  );
}

/* ---------- Cards that catch the light ---------- */
const cardSelector = [
  '.project-card',
  '.principle-card',
  '.feature-item',
  '.blog-card',
  '.team-card',
  '.contributor-card',
  '.documentation-topic',
  '.job-opening',
  '.step',
  '.use-case-grid article',
  '.integration-grid article',
  '.resource-library-grid article',
  '.support-paths-grid article',
  '.mission-pillars-grid article',
  '.jobs-principles-grid article',
  '.profile-focus-grid article',
  '.evaluation-details article',
  '.article-author-cards article',
  '.algorithm-steps li',
  '.maturity-panel',
  '.adoption-panel',
  '.complexity-note',
  '.profile-publication-card',
].join(', ');

const cards = [...document.querySelectorAll<HTMLElement>(cardSelector)].filter(
  (card) => !card.closest(artDirected),
);
cards.forEach((card) => card.classList.add('fx-card'));

if (finePointer) {
  let pending: { card: HTMLElement; x: number; y: number } | undefined;
  let frame = 0;
  document.addEventListener(
    'pointermove',
    (event) => {
      if (!(event.target instanceof Element)) return;
      const card = event.target.closest<HTMLElement>('.fx-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      pending = { card, x: event.clientX - rect.left, y: event.clientY - rect.top };
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!pending) return;
        pending.card.style.setProperty('--mx', `${pending.x.toFixed(1)}px`);
        pending.card.style.setProperty('--my', `${pending.y.toFixed(1)}px`);
      });
    },
    { passive: true },
  );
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
    const innerCards = child.classList.contains('fx-card')
      ? []
      : [...child.querySelectorAll<HTMLElement>('.fx-card')];
    if (innerCards.length > 1) innerCards.forEach((card) => blocks.add(card));
    else blocks.add(child);
  });
  cards.forEach((card) => {
    const section = card.closest('section');
    if (section && !isHero(section)) blocks.add(card);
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
  const settle = (block: HTMLElement, delay: number) => {
    window.setTimeout(() => {
      block.removeAttribute('data-fx');
      block.style.removeProperty('--fx-delay');
    }, delay + 1000);
  };
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const block = entry.target as HTMLElement;
        block.classList.add('is-in');
        observer.unobserve(block);
        settle(block, Number.parseInt(block.style.getPropertyValue('--fx-delay'), 10) || 0);
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -6% 0px' },
  );
  const siblingIndex = new Map<Element, number>();
  blocks.forEach((block) => {
    const rect = block.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94 && rect.bottom > 0) return;
    const parent = block.parentElement ?? block;
    const index = siblingIndex.get(parent) ?? 0;
    siblingIndex.set(parent, index + 1);
    block.dataset.fx = '';
    if (index) block.style.setProperty('--fx-delay', `${Math.min(index, 6) * 80}ms`);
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
      const heading = hero.querySelector('h1');
      const centered = heading ? getComputedStyle(heading).textAlign === 'center' : false;
      mountGraph(hero, { centered, still: reduceMotion });
    });
  });
}
