// Interest cards: on hover, focus or tap, play the icon once, then rest.
// Touch screens have no hover, so there a card plays as it crosses the middle of the screen.
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const STEP = 700;
  // A thin band across the middle of the screen, narrower than the gap between cards,
  // so only one card in a column is in it at a time.
  const band = matchMedia('(hover: none)').matches && 'IntersectionObserver' in window
    ? new IntersectionObserver(function (seen) {
      seen.forEach(function (s) {
        s.target.classList.toggle('in-band', s.isIntersecting);
        if (s.isIntersecting) s.target.play();
      });
    }, { rootMargin: '-49% 0px -49% 0px' })
    : null;

  document.querySelectorAll('.cards li').forEach(function (card) {
    const glyph = card.querySelector('.glyph');
    const frames = glyph.querySelectorAll('.frame');
    let busy = false;

    function play() {
      if (busy) return;
      busy = true;
      if (!frames.length) {
        glyph.classList.add('draw');
        glyph.addEventListener('animationend', function () {
          glyph.classList.remove('draw');
          busy = false;
        }, { once: true });
        return;
      }
      let i = 0;
      (function next() {
        frames[i].classList.remove('on');
        i = (i + 1) % frames.length;
        frames[i].classList.add('on');
        if (i) setTimeout(next, STEP);
        else busy = false;
      })();
    }

    card.addEventListener('mouseenter', play);
    card.addEventListener('focus', play);
    card.addEventListener('click', play);
    if (band) {
      card.play = play;
      band.observe(card);
    }
  });
})();
