(function () {
  const root = document.documentElement;
  const sections = document.querySelectorAll('main [data-tint]');

  // A section counts as "in view" when it crosses the middle line of the screen.
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) root.dataset.tint = entry.target.dataset.tint;
    });
  }, { rootMargin: '-50% 0px -50% 0px' });

  sections.forEach(function (section) { observer.observe(section); });

  // The last section may never reach mid-screen, so the footer coming into view selects it.
  const last = sections[sections.length - 1];
  const footer = document.querySelector('footer');
  if (last && footer) {
    new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) root.dataset.tint = last.dataset.tint;
    }).observe(footer);
  }
})();
