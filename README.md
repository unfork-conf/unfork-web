# Unfork website

**A new kind of gathering**

A five-day freedom festival, as a simulation: two days of building (Monday, Tuesday), open from Wednesday 09:00 to Sunday 20:00, then two days of packing up (Monday, Tuesday). It opens on Thursday at 14:00. Everything is in `site/`. There is no build step: open `site/index.html` in a browser (the typeface loads from Google Fonts, with a fallback offline).

A push to `main` publishes `site/` to https://unfork.now through GitHub Pages (`.github/workflows/deploy.yml`). The workflow replaces `?v=dev` in `site/index.html` with the version it publishes, so browsers never mix old files with new ones; give any new file the same tag.

| File | What to change there |
| --- | --- |
| `communities.js` | The wish list: visions, communities, session topics, and where each likes to camp |
| `people.js` | The nine themes and colours, invented people, what they start, kitchens, how fast each service works (`services`), who rides what and how fast (`rides`), art stations (`art`) and party names (`parties`) |
| `site.js` | Where people walk and how each community picks its spot; how many kitchens, toilets and so on (`spread(...)`) |
| `team.js` | The coordinators: handles only. Tree is first; the others come from a public post |
| `crowd.js` | How many people fit (`NMAX`), the agora in Hall 1, the jetty and boats, the coordinators’ rounds, sleep (the share who stay in town is `town` in `people.js`), meeting, starting things, stages, and the count of who has met whom (`meet`, up to four new people each time somebody sits down) |
| `people.js`, `week` | The days, when it opens and ends, the moment the page opens at, and what gets built. Who comes and goes when is in `crowd.js`, under “the week” |
| `people.js`, `full` and `first` | How many people it takes for every community to be here, and which communities come at any size |
| `people.js` again | How many come as external visitors (`visitors`), and the scarf colours that mark each community (`bands`) |
| `crowd.js`, `diary` | What the simulation remembers about each person: every hour of their week, whom they met on which day and where, distance covered, things started |
| `people.js`, `shows` and `tongues` | What people can show others, and which languages they speak, by town |
| `ui.js`, `personCard` | The card of one person, with its charts and introductions |
| `ui.js` | Compact and full pane, floating search and map filters, cards, the People tab, the Numbers tab, clock (`RATE` = festival hours per second) |
| `world.js` | The 3D ground, light through the day, camera |
| `places.js`, `venue.js` | The ground itself, with neutral names |

None of the communities has been asked. three.js is MIT (`lib/three-LICENSE.txt`).
