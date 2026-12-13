// Latar 3D: bola jaringan yang berputar (proyeksi perspektif di canvas)
(() => {
  const c = document.createElement('canvas');
  c.id = 'scene';
  c.setAttribute('aria-hidden', 'true');
  document.body.prepend(c);
  const ctx = c.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const N = 130;
  // titik disebar merata di permukaan bola
  const pts = Array.from({ length: N }, (_, i) => {
    const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996;
    return [Math.cos(a) * r, y, Math.sin(a) * r];
  });
  const links = [];
  pts.forEach((p, i) => pts.forEach((q, j) => {
    if (j > i && Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < 0.38) links.push([i, j]);
  }));
  let w, h, mx = 0, my = 0, t = 0;
  const resize = () => { w = c.width = innerWidth; h = c.height = innerHeight; if (still) draw(); };
  function draw() {
    ctx.clearRect(0, 0, w, h);
    const ry = t + mx * 0.6, rx = 0.3 + my * 0.4;
    const R = Math.min(w, h) * 0.42, cx = w > 760 ? w * 0.72 : w / 2, cy = h / 2;
    const p = pts.map(([x, y, z]) => {
      const x1 = x * Math.cos(ry) + z * Math.sin(ry), z1 = z * Math.cos(ry) - x * Math.sin(ry);
      const y1 = y * Math.cos(rx) - z1 * Math.sin(rx), z2 = y * Math.sin(rx) + z1 * Math.cos(rx);
      const s = 3 / (3 - z2);
      return [cx + x1 * R * s, cy + y1 * R * s, (z2 + 1) / 2];
    });
    const color = getComputedStyle(document.documentElement).getPropertyValue('--accent');
    ctx.strokeStyle = ctx.fillStyle = color;
    links.forEach(([i, j]) => {
      ctx.globalAlpha = 0.05 + 0.3 * p[i][2];
      ctx.beginPath(); ctx.moveTo(p[i][0], p[i][1]); ctx.lineTo(p[j][0], p[j][1]); ctx.stroke();
    });
    p.forEach(([x, y, d]) => {
      ctx.globalAlpha = 0.2 + 0.7 * d;
      ctx.beginPath(); ctx.arc(x, y, 1 + 2 * d, 0, 7); ctx.fill();
    });
  }
  addEventListener('resize', resize);
  resize();
  if (still) return;
  addEventListener('pointermove', e => { mx = e.clientX / w - 0.5; my = e.clientY / h - 0.5; });
  (function loop() { t += 0.003; draw(); requestAnimationFrame(loop); })();

  // kartu miring 3D mengikuti kursor
  document.querySelectorAll('.card').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(700px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
    });
    el.addEventListener('pointerleave', () => el.style.transform = '');
  });
})();
