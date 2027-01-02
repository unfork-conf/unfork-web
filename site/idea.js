// The big window “What is this?”: why this gathering, what it hopes for, what makes it different and what it believes. All the words are right here, so change them freely.
// It opens by itself once, on somebody’s first visit, and never over a link to something else. Later it is one click away on the first pane, and at #what-is-this.
window.IDEA = H => {
  const T = {
    title: 'Intelligence is gathering in a few hands',
    lead: 'It is time for the rest of us to gather too. Come with your community, meet all those you would never have met, and begin to do something about it together.',
    views: [['Today', 'Everybody asks the same few machines'], ['Here', 'Your own circle, and many you would never have met']],
    why: ['Why we need it', 'A handful of companies decide what thinking machines know, what they refuse and who may use them. Some of the people who build them warn that this could end in disaster for all of humanity, and they go on building. The rest of us were never asked.', 'The people who could change this live apart: free software, cypherpunks, co-ops, anarchists of every kind, makers, artists. Each of them holds a piece of the answer. We know of no other place where all of them come together.', 'So come with your community, and then go further. What matters most are the communities you would never have met. A small step out of your comfort zone, and you can make something exceptional together.'],
    hope: ['What we hope for', [
      ['Intelligence of our own', 'Open models on our own computers, shared between communities. You go home with something that works.'],
      ['A line we draw ourselves', 'What do we never hand over to a machine? People argue about it, and stay at the table.'],
      ['A life that works without AI', 'Food, repairs, messages, money, care. The more we can do for each other, the less anybody can hold over us.'],
      ['Friends before we need them', 'When things get hard, people turn to those they already know. Here they meet in time, far outside their own circle.']]],
    unlike: ['What makes it different', ['Usually', 'Here'], [
      ['You meet the people you already know', 'You meet communities you would never have met'],
      ['Speakers on a stage, and an audience', 'Any stage is yours. Take a turn'],
      ['Organisers and visitors', 'Everybody cooks, builds, fixes or takes a shift'],
      ['Sponsors with a say in what is talked about', 'No sponsors, and no stage for sale'],
      ['VIP areas', 'The same ground for everybody'],
      ['Cameras, and your real name on a badge', 'No photos unless you ask, and any name is fine'],
      ['An organisation that wants to live for ever', 'It ends completely, and anybody may copy it']]],
    believe: ['What we believe', [
      ['Whoever does the work decides', 'You need nobody’s permission. If something is missing, start it, and others will join.'],
      ['Privacy is yours', 'You decide who knows what about you, and you never have to say why.'],
      ['Own your tools', 'Networks, money and machines that think are free only if you can run, repair and copy them yourself.'],
      ['Power gathers everywhere', 'Also among people who want freedom. That is why nothing here is made to last, and next time starts from zero.'],
      ['We do not have to agree', 'Free software, cypherpunks, co-ops, anarchists of every kind: we share the question of how to live together without somebody ruling us.'],
      ['Show that it works', 'Something small that runs is worth more than a big promise.']]],
    ours: ['We start with ourselves', 'The gathering itself has to live by all this, as far as we can manage.', [
      ['A public good', 'It should belong to nobody, earn nobody a profit, and be useful even to those who never come.'],
      ['Open source and transparent', 'Plans, costs, decisions and mistakes should be there for everybody to read and copy. The people in it stay private.'],
      ['Open to everybody', 'Little money, a wheelchair, another language, or nobody to come with: none of that should keep you away.']]],
    topics: ['Nine topics, one question', 'Every topic gets asked the same thing:'],
    now: ['Where it stands', 'What you see on this page is a simulation of how it could look. The people in it are invented. The communities are real, but none of them has been asked yet. There is no date and no place so far.', 'If this speaks to you, help to make it happen. The Signal group is open to everybody who is interested.'],
    join: ['Join the Signal group', 'Join on Signal'], // the link itself is `join` in people.js
    write: ['Write to @convivialtree on X', 'https://x.com/convivialtree'],
    more: ['Read the whole story', 'about/'] // the page site/about/index.html
  };
  const esc = H.esc, X = window.WORDS, N = 72, calm = matchMedia('(prefers-reduced-motion:reduce)'); let d = null, was = '', timer = 0, view = 0;
  // The picture on top: the same 72 people, first in rows in front of three towers, then in circles
  const rings = [[66, 62, 32, 11], [178, 46, 22, 8], [290, 70, 37, 13], [52, 182, 25, 9], [168, 158, 42, 15], [288, 196, 29, 10]], alone = [[122, 108], [232, 112], [110, 226], [212, 232], [336, 136], [20, 122]];
  const rows = k => [34 + k % 12 * 26 + (k / 12 | 0) % 2 * 6, 112 + (k / 12 | 0) * 28], circles = [];
  rings.forEach(([x, y, r, n]) => { for (let j = 0; j < n; j++) { const a = j / n * 6.2832 + x; circles.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); } }); alone.forEach(p => circles.push(p));
  const spot = k => circles[k * 29 % N]; // mixed up, so that neighbours in a row end up in different circles
  const pic = () => `<svg viewBox="0 0 360 262" aria-hidden="true"><path d="M112 78V34M180 78V2M248 78V22"/>${Array.from({ length: N }, (_, k) => `<circle r="7" style="--c:${X.groups[k % 9].c};--d:${(k * 37 % N) * 9}ms"/>`).join('')}</svg>`;
  function show(v) { view = v; clearTimeout(timer); const s = d.querySelector('.ipic'); s.classList.toggle('here', !!v); s.querySelectorAll('circle').forEach((c, k) => { const [x, y] = v ? spot(k) : rows(k); c.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; }); s.querySelectorAll('button').forEach((b, k) => b.setAttribute('aria-pressed', k === v)); s.querySelector('p').textContent = T.views[v][1]; }
  const join = s => `<a href="${X.join}" target="_blank" rel="noopener">${esc(s)}</a>`;
  const pairs = (l, c) => `<dl class="${c}">${l.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`;
  function build() { d = document.createElement('dialog'); d.id = 'idea'; d.setAttribute('aria-labelledby', 'ideat');
    d.innerHTML = `<button class="x" data-i="shut" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="iroll" tabindex="-1">
<header><div><h1 id="ideat">${esc(T.title)}</h1><p>${esc(T.lead)}</p><p class="imore"><a href="${T.more[1]}">${esc(T.more[0])}</a>${join(T.join[0])}</p></div><div class="ipic">${pic()}<div role="group" aria-label="How people meet">${T.views.map((v, k) => `<button data-v="${k}">${esc(v[0])}</button>`).join('')}</div><p role="status"></p></div></header>
<div class="ibody"><section class="iwhy"><h2>${esc(T.why[0])}</h2><p>${esc(T.why[1])}</p><p>${esc(T.why[2])}</p><p class="ikey">${esc(T.why[3])}</p></section>
<section class="ihope"><h2>${esc(T.hope[0])}</h2>${pairs(T.hope[1], 'ilist')}</section>
<section class="iall"><h2>${esc(T.unlike[0])}</h2><table><thead><tr><th scope="col">${T.unlike[1][0]}</th><th scope="col">${T.unlike[1][1]}</th></tr></thead><tbody>${T.unlike[2].map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</tbody></table></section>
<section class="iall"><h2>${esc(T.believe[0])}</h2>${pairs(T.believe[1], 'igrid')}</section>
<section class="iall"><h2>${esc(T.ours[0])}</h2><p>${esc(T.ours[1])}</p>${pairs(T.ours[2], 'igrid')}</section>
<section class="iwhy"><h2>${esc(T.topics[0])}</h2><ul class="itop">${X.groups.slice(0, 9).map(g => `<li><i style="--c:${g.c}"></i>${esc(g.n)}</li>`).join('')}</ul><p>${esc(T.topics[1])}</p><button class="iask" data-i="question">${esc(X.ai.n)}</button></section>
<section class="ihope"><h2>${esc(T.now[0])}</h2><p>${esc(T.now[1])}</p><p>${esc(T.now[2])}</p><p class="ijoin">${join(T.join[0])}<a href="${T.write[1]}" target="_blank" rel="noopener">${esc(T.write[0])}</a></p></section></div></div>
<footer><button class="main" data-i="shut">Look around</button>${join(T.join[1])}<button class="quiet" data-i="who">Who could be there</button><button class="quiet" data-i="copy">Copy link</button></footer>`;
    document.body.appendChild(d); d.addEventListener('close', closed); d.onclick = e => { if (e.target === d) return shut(); const b = e.target.closest('button'); if (!b) return; if (b.dataset.v) return show(+b.dataset.v); const k = b.dataset.i; if (k === 'copy') return H.copy(location.href.split('#')[0] + '#what-is-this', b); shut(); if (k === 'who') H.tab('who'); else if (k === 'question') H.deep('question'); }; }
  const shut = () => { if (d.close) d.close(); else d.removeAttribute('open'); closed(); };
  function closed() { clearTimeout(timer); if (location.hash === '#what-is-this') H.hash(was); }
  function open() { if (!d) build(); if (d.open) return; was = location.hash.slice(1); if (!was || was === 'what-is-this') was = 'now'; H.store('gathering-met', 1); if (d.showModal) d.showModal(); else d.setAttribute('open', ''); H.hash('what-is-this'); const r = d.querySelector('.iroll'); r.scrollTop = 0; r.focus({ preventScroll: true }); const s = d.querySelector('.ipic'); s.classList.add('still'); show(calm.matches ? 1 : 0); s.getBoundingClientRect(); s.classList.remove('still'); if (!calm.matches) timer = setTimeout(() => show(1), 1500); }
  // on a first visit, as soon as the loading screen goes away
  function first() { const b = document.getElementById('boot'); if (b && !b.classList.contains('gone')) return setTimeout(first, 60); open(); }
  return { open, first, get on() { return !!d && d.open; } };
};
