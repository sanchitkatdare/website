(function () {
  const root = document.documentElement;
  const sections = Array.from(document.querySelectorAll('main [data-tint]'));
  if (!sections.length) return;
  let queued = false;

  // The section in view is the last one whose top has passed the middle of the screen.
  // At the very top and bottom of the page, the first and last sections win.
  function update() {
    queued = false;
    const middle = innerHeight / 2;
    let current = sections[0];
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= middle) current = section;
    });
    if (scrollY < 10) current = sections[0];
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 10) current = sections[sections.length - 1];
    root.dataset.tint = current.dataset.tint;
  }

  addEventListener('scroll', function () {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }, { passive: true });
  addEventListener('resize', update);
  update();
})();
