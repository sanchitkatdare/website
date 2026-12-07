(function () {
  const data = window.EXPERIENCE;
  const box = document.querySelector('.exp');
  if (!data || !box) return;
  const input = box.querySelector('.exp-query');
  const results = box.querySelector('.exp-results');
  const entries = data.entries || [];
  const aliases = data.aliases || {};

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
    if (tag === query) return 3;
    if (tag.startsWith(query) || tag.split(' ').some(function (w) { return w.startsWith(query); })) return 2;
    const allowed = query.length >= 8 ? 2 : query.length >= 4 ? 1 : 0;
    if (allowed && distance(tag, query) <= allowed) return 1;
    return 0;
  }

  function tagList(tags, query) {
    const ul = document.createElement('ul');
    ul.className = 'exp-tags';
    tags.forEach(function (tag) {
      const li = document.createElement('li');
      li.textContent = tag;
      if (query && score(tag, query)) li.className = 'hit';
      ul.appendChild(li);
    });
    return ul;
  }

  // Empty box: the most-used tags as buttons that run a search.
  function showSuggestions() {
    const counts = {};
    entries.forEach(function (e) { e.tags.forEach(function (t) { counts[t] = (counts[t] || 0) + 1; }); });
    const top = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; }).slice(0, 12);
    const ul = document.createElement('ul');
    ul.className = 'exp-suggest';
    top.forEach(function (tag) {
      const li = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = tag;
      button.addEventListener('click', function () {
        input.value = tag;
        search();
      });
      li.appendChild(button);
      ul.appendChild(li);
    });
    results.replaceChildren(ul);
  }

  function search() {
    let query = input.value.trim().toLowerCase();
    if (!query) return showSuggestions();
    query = aliases[query] || query;

    const matches = entries
      .map(function (e) { return { entry: e, best: Math.max.apply(null, e.tags.map(function (t) { return score(t, query); })) }; })
      .filter(function (m) { return m.best > 0; })
      .sort(function (a, b) { return b.best - a.best; });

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
      card.append(p, tagList(m.entry.tags, query));
      return card;
    }));
  }

  input.addEventListener('input', search);
  box.hidden = false;
  showSuggestions();
})();
