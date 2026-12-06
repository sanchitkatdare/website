(function () {
  const list = document.querySelector('.principles');
  const button = document.querySelector('.next-principle');
  if (!list || !button) return;
  const items = list.querySelectorAll('li');
  const count = button.querySelector('.count');
  const delayMs = 4000;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0;
  let timer = null;
  let paused = false;

  function show() {
    items.forEach(function (item, n) { item.hidden = n !== i; });
    count.textContent = (i + 1) + ' / ' + items.length;
  }

  function next() {
    i = (i + 1) % items.length;
    show();
  }

  // Cycles on its own, except with reduced motion or while the viewer hovers or uses the keyboard on it.
  function restart() {
    clearInterval(timer);
    if (!reduceMotion && !paused) timer = setInterval(next, delayMs);
  }

  const section = list.closest('section');
  section.addEventListener('mouseenter', function () { paused = true; restart(); });
  section.addEventListener('mouseleave', function () { paused = false; restart(); });
  // Keyboard focus pauses it. A mouse click on the button does not.
  section.addEventListener('focusin', function (e) {
    if (e.target.matches(':focus-visible')) { paused = true; restart(); }
  });
  section.addEventListener('focusout', function () { paused = false; restart(); });

  list.classList.add('one');
  button.hidden = false;
  button.addEventListener('click', function () {
    next();
    restart();
  });
  show();
  restart();
})();
