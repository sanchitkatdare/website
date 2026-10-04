(function () {
  const el = document.querySelector('.flip');
  if (!el) return;
  const suffix = document.querySelector('.flip-suffix');
  const inner = el.querySelector('span');
  const words = el.dataset.words.split(',');
  const cycles = 1;
  const total = words.length * cycles;
  const flipMs = 400;
  const holdMs = 800;
  const settleMs = 1200;
  let i = 0;

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    if (suffix) suffix.classList.add('dropped');
    return;
  }

  function tick() {
    el.classList.add('flipping');
    setTimeout(() => {
      i++;
      inner.textContent = words[i % words.length];
      el.classList.remove('flipping');
      if (i < total) {
        setTimeout(tick, holdMs);
      } else if (suffix) {
        setTimeout(() => suffix.classList.add('dropping'), settleMs);
      }
    }, flipMs);
  }
  setTimeout(tick, holdMs);
})();
