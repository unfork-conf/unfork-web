// The big window “What is this?”: why this gathering, what it hopes for, what makes it different and what it believes. All the words are right here, so change them freely.
// It opens by itself once, on somebody’s first visit, and never over a link to something else. Later it is one click away on the first pane, and at #what-is-this.
window.IDEA = H => {
  const T = {
    title: 'Five days where nobody is the audience',
    lead: 'When friends spend a weekend together, nobody asks who organises it and who attends. Some cook, some bring instruments, some start a talk that lasts until sunrise. A new kind of gathering tries the same with thousands of people.',
    views: [['Usually', 'One person talks, everybody else listens'], ['Here', 'Many circles, and you can join any of them']],
    why: ['Why we need it', 'Technology moves fast. The way we live together hardly moves at all. Much of public life has gone to social networks, where we compete for attention. And when we finally meet, the winners of that game stand on a stage, and everybody else sits below.', 'We are losing the habit of meeting, of disagreeing and of thinking together, just when machines begin to think for us. Here we practise it again.'],
    hope: ['What we hope for', [
      ['Strangers become friends', 'You meet people you would never have chosen to follow.'],
      ['Ideas become things', 'You go home with something that works: your own network, your own keys, your own server.'],
      ['People disagree and stay at the table', 'They quarrel, they listen, and they eat together afterwards.'],
      ['Hope to take home', 'For five days you have seen that we can live and work together differently.']]],
    unlike: ['What makes it different', ['Usually', 'Here'], [
      ['Speakers on a stage, and an audience', 'Any stage is yours. Take a turn'],
      ['Organisers and visitors', 'Everybody cooks, builds, fixes or takes a shift'],
      ['Sponsors with a say in what is talked about', 'No sponsors, and no stage for sale'],
      ['VIP areas', 'The same ground for everybody'],
      ['Cameras, and your real name on a badge', 'No photos unless you ask, and any name is fine'],
      ['An organisation that wants to live for ever', 'It ends completely, and anybody may copy it']]],
    believe: ['What we believe', [
      ['Whoever does the work decides', 'You need nobody’s permission. If something is missing, start it, and others will join.'],
      ['Privacy is yours', 'You decide who knows what about you, and you never have to say why.'],
      ['Own your tools', 'Networks, money and knowledge are free only if you can run, repair and copy them yourself.'],
      ['Power gathers everywhere', 'Also among people who want freedom. That is why nothing here is made to last, and next time starts from zero.'],
      ['We do not have to agree', 'Free software, cypherpunks, co-ops, anarchists of every kind: we share the question of how to live together without somebody ruling us.'],
      ['Show that it works', 'Something small that runs is worth more than a big promise.']]],
    topics: ['Nine topics, one question', 'Every topic gets asked the same thing:'],
    now: ['Where it stands', 'What you see on this page is a simulation of how it could look. The people in it are invented. The communities are real, but none of them has been asked yet. There is no date and no place so far.', 'If this speaks to you, help to make it happen.'],
    write: ['Write to @convivialtree on X', 'https://x.com/convivialtree'],
    more: ['Read the whole story', 'about/'] // the page site/about/index.html
  };
  const esc = H.esc, X = window.WORDS, N = 72, calm = matchMedia('(prefers-reduced-motion:reduce)'); let d = null, was = '', timer = 0, view = 0;
  // The picture on top: the same 72 people, first in rows in front of one, then in circles
  const rings = [[66, 62, 32, 11], [178, 46, 22, 8], [290, 70, 37, 13], [52, 182, 25, 9], [168, 158, 42, 15], [288, 196, 29, 10]], alone = [[122, 108], [232, 112], [110, 226], [212, 232], [336, 136], [20, 122]];
  const rows = k => k ? [36 + (k - 1) % 12 * 26 + ((k - 1) / 12 | 0) % 2 * 6, 92 + ((k - 1) / 12 | 0) * 28] : [180, 34], circles = [];
  rings.forEach(([x, y, r, n]) => { for (let j = 0; j < n; j++) { const a = j / n * 6.2832 + x; circles.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); } }); alone.forEach(p => circles.push(p));
  const spot = k => circles[k * 29 % N]; // mixed up, so that neighbours in a row end up in different circles
  const pic = () => `<svg viewBox="0 0 360 262" aria-hidden="true"><path d="M132 34h96"/>${Array.from({ length: N }, (_, k) => `<circle r="7" style="--c:${X.groups[k % 9].c};--d:${(k * 37 % N) * 9}ms"/>`).join('')}</svg>`;
  function show(v) { view = v; clearTimeout(timer); const s = d.querySelector('.ipic'); s.classList.toggle('here', !!v); s.querySelectorAll('circle').forEach((c, k) => { const [x, y] = v ? spot(k) : rows(k); c.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; }); s.querySelectorAll('button').forEach((b, k) => b.setAttribute('aria-pressed', k === v)); s.querySelector('p').textContent = T.views[v][1]; }
  const pairs = (l, c) => `<dl class="${c}">${l.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`;
  function build() { d = document.createElement('dialog'); d.id = 'idea'; d.setAttribute('aria-labelledby', 'ideat');
    d.innerHTML = `<button class="x" data-i="shut" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="iroll" tabindex="-1">
<header><div><h1 id="ideat">${esc(T.title)}</h1><p>${esc(T.lead)}</p><p class="imore"><a href="${T.more[1]}">${esc(T.more[0])}</a></p></div><div class="ipic">${pic()}<div role="group" aria-label="How people meet">${T.views.map((v, k) => `<button data-v="${k}">${esc(v[0])}</button>`).join('')}</div><p role="status"></p></div></header>
<div class="ibody"><section class="iwhy"><h2>${esc(T.why[0])}</h2><p>${esc(T.why[1])}</p><p>${esc(T.why[2])}</p></section>
<section class="ihope"><h2>${esc(T.hope[0])}</h2>${pairs(T.hope[1], 'ilist')}</section>
<section class="iall"><h2>${esc(T.unlike[0])}</h2><table><thead><tr><th scope="col">${T.unlike[1][0]}</th><th scope="col">${T.unlike[1][1]}</th></tr></thead><tbody>${T.unlike[2].map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</tbody></table></section>
<section class="iall"><h2>${esc(T.believe[0])}</h2>${pairs(T.believe[1], 'igrid')}</section>
<section class="iwhy"><h2>${esc(T.topics[0])}</h2><ul class="itop">${X.groups.slice(0, 9).map(g => `<li><i style="--c:${g.c}"></i>${esc(g.n)}</li>`).join('')}</ul><p>${esc(T.topics[1])}</p><button class="iask" data-i="question">${esc(X.ai.n)}</button></section>
<section class="ihope"><h2>${esc(T.now[0])}</h2><p>${esc(T.now[1])}</p><p>${esc(T.now[2])} <a href="${T.write[1]}" target="_blank" rel="noopener">${esc(T.write[0])}</a></p></section></div></div>
<footer><button class="main" data-i="shut">Look around</button><button class="quiet" data-i="who">Who could be there</button><button class="quiet" data-i="copy">Copy link</button></footer>`;
    document.body.appendChild(d); d.addEventListener('close', closed); d.onclick = e => { if (e.target === d) return shut(); const b = e.target.closest('button'); if (!b) return; if (b.dataset.v) return show(+b.dataset.v); const k = b.dataset.i; if (k === 'copy') return H.copy(location.href.split('#')[0] + '#what-is-this', b); shut(); if (k === 'who') H.tab('who'); else if (k === 'question') H.deep('question'); }; }
  const shut = () => { if (d.close) d.close(); else d.removeAttribute('open'); closed(); };
  function closed() { clearTimeout(timer); if (location.hash === '#what-is-this') H.hash(was); }
  function open() { if (!d) build(); if (d.open) return; was = location.hash.slice(1); if (!was || was === 'what-is-this') was = 'now'; H.store('gathering-met', 1); if (d.showModal) d.showModal(); else d.setAttribute('open', ''); H.hash('what-is-this'); const r = d.querySelector('.iroll'); r.scrollTop = 0; r.focus({ preventScroll: true }); const s = d.querySelector('.ipic'); s.classList.add('still'); show(calm.matches ? 1 : 0); s.getBoundingClientRect(); s.classList.remove('still'); if (!calm.matches) timer = setTimeout(() => show(1), 1500); }
  // on a first visit, as soon as the loading screen goes away
  function first() { const b = document.getElementById('boot'); if (b && !b.classList.contains('gone')) return setTimeout(first, 60); open(); }
  return { open, first, get on() { return !!d && d.open; } };
};
