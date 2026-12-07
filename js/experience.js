(function () {
  const data = window.EXPERIENCE;
  const box = document.querySelector('.exp');
  if (!data || !box) return;
  const input = box.querySelector('.exp-query');
  const results = box.querySelector('.exp-results');
  const entries = data.entries || [];
  // Alias keys in lowercase, like the query ("JS" in the data still matches "js").
  const aliases = {};
  Object.keys(data.aliases || {}).forEach(function (k) { aliases[k.trim().toLowerCase()] = data.aliases[k]; });

  // Edit distance where swapping two neighbouring letters counts as one change ("pyhton").
  function distance(a, b) {
    const d = [];
    for (let i = 0; i <= a.length; i++) d[i] = [i];
    for (let j = 0; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
        }
      }
    }
    return d[a.length][b.length];
  }

  // 3 = exact tag, 2 = tag (or a word in it) starts with the query, 1 = small typo, 0 = no match.
  function score(tag, query) {
    tag = tag.trim().toLowerCase(); // compare in lowercase; results still show the tag as written ("AWS")
    if (tag === query) return 3;
    if (tag.startsWith(query) || tag.split(' ').some(function (w) { return w.startsWith(query); })) return 2;
    const allowed = query.length >= 8 ? 2 : query.length >= 4 ? 1 : 0;
    if (allowed && distance(tag, query) <= allowed) return 1;
    return 0;
  }

  // Blurb words, so a search finds words that are not tags. Common words are left out.
  const STOP = new Set(['an', 'and', 'as', 'at', 'be', 'by', 'for', 'from', 'in', 'into', 'is', 'it', 'its', 'me', 'my', 'of', 'on', 'or', 'so', 'that', 'the', 'this', 'to', 'up', 'was', 'we', 'with']);
  const blurbs = entries.map(function (e) {
    const text = e.blurb.toLowerCase();
    const words = text.split(/[^a-z0-9+#]+/).filter(function (w) { return w.length >= 2 && !STOP.has(w); });
    return { text: text, words: words };
  });

  // Always below any tag match: 0.6 = a blurb word (or phrase), 0.5 = a blurb word starts with the query. No typos.
  function blurbScore(b, query) {
    if (query.length < 2) return 0;
    if (query.indexOf(' ') >= 0) return b.text.indexOf(query) >= 0 ? 0.6 : 0;
    if (b.words.indexOf(query) >= 0) return 0.6;
    return b.words.some(function (w) { return w.startsWith(query); }) ? 0.5 : 0;
  }

  // Only the tags that matched, so the reader sees why the entry came up.
  function tagList(tags) {
    const ul = document.createElement('ul');
    ul.className = 'exp-tags';
    tags.forEach(function (tag) {
      const li = document.createElement('li');
      li.textContent = tag;
      ul.appendChild(li);
    });
    return ul;
  }

  function showHint() {
    const p = document.createElement('p');
    p.className = 'exp-hint';
    p.textContent = 'My experience with it will appear here.';
    results.replaceChildren(p);
  }

  function search() {
    let query = input.value.trim().toLowerCase();
    if (!query) return showHint();
    // Own keys only, so "constructor" or "__proto__" are searched as plain text.
    if (Object.prototype.hasOwnProperty.call(aliases, query)) query = aliases[query].trim().toLowerCase();

    // Best match first; ties go to the entry with more matching tags. Show the top 2.
    const matches = entries
      .map(function (e, i) {
        const scores = e.tags.map(function (t) { return score(t, query); });
        return {
          entry: e,
          best: Math.max.apply(null, scores.concat(blurbScore(blurbs[i], query))),
          hits: e.tags.filter(function (t, k) { return scores[k] > 0; }),
        };
      })
      .filter(function (m) { return m.best > 0; })
      .sort(function (a, b) { return b.best - a.best || b.hits.length - a.hits.length; })
      .slice(0, 2);

    if (!matches.length) {
      const p = document.createElement('p');
      p.className = 'exp-none';
      p.append('Nothing on "' + input.value.trim() + '" yet. ');
      const a = document.createElement('a');
      a.href = '#contact';
      a.textContent = 'Ask me about it';
      p.append(a, '.');
      return results.replaceChildren(p);
    }

    results.replaceChildren.apply(results, matches.map(function (m) {
      const card = document.createElement('article');
      card.className = 'exp-card';
      const p = document.createElement('p');
      p.textContent = m.entry.blurb;
      card.append(p);
      if (m.hits.length) card.append(tagList(m.hits));
      return card;
    }));
  }

  // Update after a short pause in typing, so screen readers announce results once, not per key.
  let timer;
  input.addEventListener('input', function () {
    clearTimeout(timer);
    timer = setTimeout(search, 150);
  });
  box.hidden = false;
  showHint();
})();
