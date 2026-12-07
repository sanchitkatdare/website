// Interest cards: on hover, focus or tap, play the icon once, then rest.
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const STEP = 700;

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
  });
})();
