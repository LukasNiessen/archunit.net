/**
 * A quiet dependency graph behind a page hero. Nodes sit in layers, edges only point forward,
 * and small packets travel along them, the way dependencies should flow. Nodes near the pointer
 * lean toward it and brighten. Language pages tint it with their accent colour.
 */

type GraphNode = {
  ax: number;
  ay: number;
  x: number;
  y: number;
  phase: number;
  amp: number;
  glow: number;
};
type GraphEdge = { a: GraphNode; b: GraphNode };
type Packet = { edge: GraphEdge; t: number; speed: number };
type Rgb = [number, number, number];

const hexToRgb = (value: string): Rgb | undefined => {
  const match = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(value.trim());
  if (!match) return undefined;
  return [
    Number.parseInt(match[1] ?? '0', 16),
    Number.parseInt(match[2] ?? '0', 16),
    Number.parseInt(match[3] ?? '0', 16),
  ];
};
const mix = (a: Rgb, b: Rgb, amount: number): Rgb => [
  Math.round(a[0] + (b[0] - a[0]) * amount),
  Math.round(a[1] + (b[1] - a[1]) * amount),
  Math.round(a[2] + (b[2] - a[2]) * amount),
];
const rgba = (color: Rgb, alpha: number) =>
  `rgba(${color[0]},${color[1]},${color[2]},${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;

export function mountGraph(host: HTMLElement, options: { centered: boolean; still: boolean }) {
  const canvas = document.createElement('canvas');
  canvas.className = options.centered ? 'fx-graph fx-graph--center' : 'fx-graph';
  canvas.setAttribute('aria-hidden', 'true');
  const context = canvas.getContext('2d');
  if (!context) return;
  const ctx = context;
  if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
  host.style.isolation = 'isolate';
  host.prepend(canvas);

  let width = 0;
  let height = 0;
  let dpr = 1;
  let nodes: GraphNode[] = [];
  let edges: GraphEdge[] = [];
  let packets: Packet[] = [];
  let running = false;
  let visible = true;
  let frame = 0;
  let last = performance.now();
  const pointer = { x: 0, y: 0, active: false };

  const palette = { node: [122, 167, 255] as Rgb, line: [150, 180, 235] as Rgb, light: false };
  const readPalette = () => {
    const light = document.documentElement.dataset.theme === 'light';
    const accent = hexToRgb(getComputedStyle(host).getPropertyValue('--project-accent'));
    const base: Rgb = accent ?? (light ? [47, 98, 217] : [122, 167, 255]);
    palette.light = light;
    palette.node = light ? mix(base, [10, 20, 34], 0.42) : base;
    palette.line = light ? mix(base, [10, 20, 34], 0.3) : mix(base, [190, 205, 235], 0.4);
  };

  // A small seeded generator keeps the layout stable between resizes.
  const build = () => {
    let seed = 1913;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    const columns = Math.max(4, Math.round(width / 170));
    const columnWidth = width / columns;
    const layers: GraphNode[][] = [];
    for (let column = 0; column < columns; column += 1) {
      const count = Math.max(2, Math.round(height / 130) + Math.floor(random() * 2) - 1);
      const layer: GraphNode[] = [];
      for (let row = 0; row < count; row += 1) {
        const ax = columnWidth * (column + 0.5) + (random() - 0.5) * columnWidth * 0.55;
        const ay = (height / (count + 1)) * (row + 1) + (random() - 0.5) * 60;
        layer.push({
          ax,
          ay,
          x: ax,
          y: ay,
          phase: random() * Math.PI * 2,
          amp: 4 + random() * 8,
          glow: 0,
        });
      }
      layers.push(layer);
    }
    edges = [];
    layers.forEach((layer, column) => {
      const next = layers[column + 1];
      if (!next) return;
      layer.forEach((node) => {
        const nearest = [...next].sort(
          (p, q) => Math.abs(p.ay - node.ay) - Math.abs(q.ay - node.ay),
        );
        const links = random() > 0.5 ? 2 : 1;
        nearest.slice(0, links).forEach((target) => edges.push({ a: node, b: target }));
      });
    });
    nodes = layers.flat();
    packets = Array.from(
      { length: Math.min(16, Math.max(5, Math.round(edges.length / 4))) },
      () => {
        const edge = edges[Math.floor(random() * edges.length)];
        return edge ? { edge, t: random(), speed: 0.1 + random() * 0.16 } : undefined;
      },
    ).filter((packet): packet is Packet => Boolean(packet));
  };

  const layout = () => {
    const rect = host.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    build();
  };

  const point = (edge: GraphEdge, t: number) => {
    const mx = (edge.a.x + edge.b.x) / 2;
    const u = 1 - t;
    return {
      x: u * u * u * edge.a.x + 3 * u * u * t * mx + 3 * u * t * t * mx + t * t * t * edge.b.x,
      y:
        u * u * u * edge.a.y +
        3 * u * u * t * edge.a.y +
        3 * u * t * t * edge.b.y +
        t * t * t * edge.b.y,
    };
  };

  const draw = (now: number) => {
    const t = now / 1000;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const animate = !options.still;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    nodes.forEach((node) => {
      let x = node.ax + (animate ? Math.cos(t * 0.32 + node.phase) * node.amp : 0);
      let y = node.ay + (animate ? Math.sin(t * 0.4 + node.phase * 1.3) * node.amp : 0);
      let target = 0;
      if (pointer.active) {
        const dx = pointer.x - x;
        const dy = pointer.y - y;
        const distance = Math.hypot(dx, dy);
        if (distance < 190) {
          const pull = 1 - distance / 190;
          x += dx * pull * 0.1;
          y += dy * pull * 0.1;
          target = pull;
        }
      }
      node.x = x;
      node.y = y;
      node.glow += (target - node.glow) * 0.1;
    });

    const lineAlpha = palette.light ? 0.16 : 0.12;
    ctx.lineWidth = 1;
    edges.forEach((edge) => {
      const glow = Math.max(edge.a.glow, edge.b.glow);
      const mx = (edge.a.x + edge.b.x) / 2;
      ctx.strokeStyle = rgba(palette.line, lineAlpha + glow * 0.3);
      ctx.beginPath();
      ctx.moveTo(edge.a.x, edge.a.y);
      ctx.bezierCurveTo(mx, edge.a.y, mx, edge.b.y, edge.b.x, edge.b.y);
      ctx.stroke();
    });

    packets.forEach((packet) => {
      if (animate) {
        packet.t += packet.speed * dt;
        if (packet.t >= 1) {
          const onward = edges.filter((edge) => edge.a === packet.edge.b);
          const next = onward[Math.floor(Math.random() * onward.length)];
          packet.edge =
            next ?? edges[Math.floor(Math.random() * Math.min(edges.length, 6))] ?? packet.edge;
          packet.t = 0;
        }
      }
      const head = point(packet.edge, packet.t);
      const fade = Math.sin(Math.PI * packet.t);
      ctx.fillStyle = rgba(palette.node, (palette.light ? 0.5 : 0.75) * fade);
      ctx.beginPath();
      ctx.arc(head.x, head.y, 1.7, 0, Math.PI * 2);
      ctx.fill();
      if (!palette.light) {
        ctx.fillStyle = rgba(palette.node, 0.12 * fade);
        ctx.beginPath();
        ctx.arc(head.x, head.y, 6, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    nodes.forEach((node) => {
      ctx.fillStyle = rgba(palette.node, (palette.light ? 0.34 : 0.4) + node.glow * 0.55);
      ctx.beginPath();
      ctx.arc(node.x, node.y, 1.8 + node.glow * 1.4, 0, Math.PI * 2);
      ctx.fill();
      if (node.glow > 0.04) {
        ctx.strokeStyle = rgba(palette.node, node.glow * 0.3);
        ctx.beginPath();
        ctx.arc(node.x, node.y, 5 + node.glow * 6, 0, Math.PI * 2);
        ctx.stroke();
      }
    });
  };

  const loop = (now: number) => {
    draw(now);
    if (running) frame = requestAnimationFrame(loop);
  };
  const play = () => {
    if (running || options.still || !visible || document.hidden) return;
    running = true;
    last = performance.now();
    frame = requestAnimationFrame(loop);
  };
  const pause = () => {
    running = false;
    cancelAnimationFrame(frame);
  };

  readPalette();
  layout();
  draw(performance.now());
  canvas.classList.add('is-ready');
  play();

  new ResizeObserver(() => {
    layout();
    draw(performance.now());
  }).observe(host);
  new IntersectionObserver(([entry]) => {
    visible = Boolean(entry?.isIntersecting);
    if (visible) play();
    else pause();
  }).observe(host);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause();
    else play();
  });
  new MutationObserver(() => {
    readPalette();
    draw(performance.now());
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  if (!options.still) {
    host.addEventListener('pointermove', (event) => {
      const rect = host.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    });
    host.addEventListener('pointerleave', () => {
      pointer.active = false;
    });
  }
}
