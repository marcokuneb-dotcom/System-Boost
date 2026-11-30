/* Sistema BOOST · Animaciones: anuncios grandes (BOOST!, BALANCE BREAKER...) y contadores que suben.
   Todo respeta "reducir movimiento" del sistema: si está activo, no se anima nada. */

function burst(text, kind) {
  if (RM()) return;
  const b = document.createElement('div');
  b.className = 'burst ' + (kind || 'g');
  b.setAttribute('aria-hidden', 'true');
  b.innerHTML = `<span>${esc(text)}</span>`;
  document.body.appendChild(b);
  setTimeout(() => b.remove(), 1300);
}

function countUp(el, from, to, dur = 750) {
  if (!el) return;
  if (RM() || from === to) { el.textContent = to; return; }
  const t0 = performance.now();
  const step = now => {
    const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
    el.textContent = Math.round(from + (to - from) * e);
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
