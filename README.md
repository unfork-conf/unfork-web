# Unfork website

**A new kind of gathering**

A five-day freedom festival, as a simulation: two days of building (Monday, Tuesday), open from Wednesday 09:00 to Sunday 20:00, then two days of packing up (Monday, Tuesday). It opens on Thursday at 14:00. Everything is in `site/`. There is no build step: open `site/index.html` in a browser (the typeface loads from Google Fonts, with a fallback offline).

A push to `main` publishes `site/` to https://unfork.now through GitHub Pages (`.github/workflows/deploy.yml`). The workflow replaces `?v=dev` in `site/index.html` with the version it publishes, so browsers never mix old files with new ones; give any new file the same tag.

| File | What to change there |
| --- | --- |
| `communities.js` | The wish list: visions, communities, session topics, and where each likes to camp |
| `people.js` | The nine themes (Open AI is the ninth), one more for whoever fits none of them, their colours, invented people, what they start, kitchens, how fast each service works (`services`), who rides what and how fast (`rides`), art stations (`art`) and party names (`parties`) |
| `site.js` | Where people walk and how each community picks its spot; how many kitchens, toilets and so on (`spread(...)`) |
| `team.js` | The coordinators and the special guest. Tree is first; the others come from a public post. The lines about them come from their public X profiles (December 2026); somebody without a line has no profile we could be sure of, so nothing is invented. `with` is their community, `rides` what they get around on |
| `people.js`, `secrets` and `whispers` | Small things hidden on the ground, and answers the search gives to a few odd questions |
| `crowd.js` | How many people fit (`NMAX`), the agora in Hall 1, the jetty and boats, the coordinators’ rounds, sleep (the share who stay in town is `town` in `people.js`), meeting, starting things, stages, and the count of who has met whom (`meet`, up to four new people each time somebody sits down) |
| `people.js`, `week` | The days, when it opens and ends, the moment the page opens at, and what gets built. Who comes and goes when is in `crowd.js`, under “the week” |
| `people.js`, `full` and `first` | How many people it takes for every community to be here, and which communities come at any size |
| `people.js` again | How many come as external visitors (`visitors`), and the scarf colours that mark each community (`bands`) |
| `people.js`, `monuments` and `pavilions` | The big things to meet at, and one open pavilion for each topic, in the order of the topics. The last field of a monument says who it belongs to: `by` names communities that camp right beside it (spelled exactly as in `communities.js`), `of` names topics that settle around it. Shapes are drawn by `landmark` in `crowd.js`; `site.js` finds them open lawn and keeps their full width clear of every building |
| `people.js`, `attractions` | Installations that let people try out an idea: secret sharing, zero-knowledge proofs, a mesh that heals. They take the same `by` and `of`; those without either belong to everybody and stand beside the busiest roads. `learn` is the short lesson on the card, for monuments and pavilions too. The moving parts and the places for people are in `machine` and `RIDE` in `crowd.js`; whoever takes part is a person from the simulation, and the piece answers to how many there are |
| `people.js`, `teams` and `crew` | Who keeps the place running: twelve teams, each a mix of paid people, volunteers and a few team leads. `needs` holds the rules for how many have to be there at once, `paid` and `must` the share that is paid and the share that stays paid, `crew` the length of shifts. All of it is assumption, and every number on the Crew cards is counted from it (`needAt` and `planFor` in `crowd.js`). Volunteers are people from the simulation, never the coordinators or guests; paid people come in for their shift through a gate and are not counted as visitors |
| `people.js`, `train` | The festival shuttle (called `train` in the code): names of the shuttles, seats, stops. The line itself is `VENUE.line` in `venue.js`, down the middle of the roads (a few road strips that lay beside their paving were moved onto it); nothing is placed on a road (`offRoad` in `site.js`); it runs from the opening to the end and never while people build or pack, with one more between the `night` hours; how it drives, and how many run at which size (`fleet`), is in `crowd.js` |
| `people.js`, `services` | All 26 kinds, from kitchens and toilets to name tables, the exchange, the privacy clinic, the print shop, the hardware bench, the server barn, washing-up, internet, care team, info points, night safety, family area, step-free points, shelter, tool library, lockers, bus to town, swap market, laundry and sauna: words, opening hours (`h`), who needs them (`share`) and how many there are for the number of people (`few`, `usual`) |
| `people.js`, `coordination` | The coordinators in the Crew view. The people come from `team.js`; only the words are here |
| `people.js`, `rules` and `photos` | The house rules, and the one about photos: not allowed anywhere, unless a piece has `photo: 1` (it then gets a picture frame beside it) or everybody in the picture agrees. `photos.never` lists the places where nobody can say yes |
| `people.js`, `rites` and `games` | What happens at a certain hour: key signing, the blackout hour, the burning of the logs, find the informer. `at` is the shape of the installation, `days` counts from Monday as 0, `from` and `to` are hours, one place for every `per` people awake, at most `most` |
| `people.js`, `drops` and `museum` | The trail of six dead drops (the clues are worked out from where things really stand), and the glass cases in the museum of broken promises |
| `ui.js`, `campCard` | The card of one community: when to find them, who they are close to, who they should meet |
| `crowd.js`, `diary` | What the simulation remembers about each person: every hour of their week, whom they met on which day and where, distance covered, things started |
| `people.js`, `shows` and `tongues` | What people can show others, and which languages they speak, by town |
| `ui.js`, `personCard` | The card of one person, with its charts and introductions |
| `ui.js` | Compact and full pane, floating search and map filters, cards, the People tab, the Numbers tab, clock. Speeds are true: 1× is one second per second, and people never move slower than real walking pace (`PACE` in `world.js`). `PAIR` says which map layer a service brings along, `WHOLE` lists the views of the whole ground |
| `layers.js` | The map layers: crowds, wifi, noise, shade, light at night, walks to the nearest toilet, water, food and first aid, neighbourhoods, meetings, main paths, and what to keep free. Each has its own numbers, colours and sentence |
| `ui.js`, `svcCard` | The card of one service: how busy it is by the hour, what it uses up, who comes and from where |
| `crowd.js`, `estimate` | Visits to services. Hours somebody watches are counted; hours that are skipped are estimated from how often people go (`EAT`, `WAKE`, `OFTEN`), which comes within about a fifth of the counted ones. What a visit uses up is `needs` in `people.js`, and a guess |
| `crowd.js`, `outline` | The outline round whatever is under the pointer or has its card open |
| `site.js`, `cover` | The roof every community sits under when it rains: eleven kinds (`ROOFS`), chosen by the name of the community and placed before the tents, clear of roads, walls, trees and each other. About one in ten stays under the open sky. The shapes are `covers` in `crowd.js`, the words `ROOF` in `ui.js` |
| `crowd.js`, `pals`, `works` and `threads` | What meetings lead to. People look for those they met on an earlier day; some who keep meeting begin something together (`begin`, names in `works` in `people.js`); circles that get too big split, and stages dissolve into small circles (`partOff`) |
| `crowd.js`, `health` | The figures at the top of the Numbers tab: who is alone, who gives something, how much of the attention the biggest gatherings take. Nobody is ranked by how many people they know |
| `crowd.js`, `BELIEVE` | Four assumptions about people that can be changed under “What if people were different?”. The first number is the usual position. The week is then lived again from Monday |
| `people.js`, `ai` | “What do we still think for ourselves?”, with three questions for each topic |
| `crowd.js`, `after` | Six months later: which friendships and projects last. A simple made-up rule, only ever about invented people |
| `ui.js`, `storyOf` and `meCard` | Somebody’s story, put together from what the simulation did to them (never for coordinators, guests or paid people), and “Imagine yourself here”. What a visitor writes there stays in the memory of the page |
| `world.js` | The 3D ground, light through the day, camera |
| `places.js`, `venue.js` | The ground itself, with neutral names |

None of the communities has been asked. three.js is MIT (`lib/three-LICENSE.txt`).

## Links and seeds

- Everything that can be opened has a link, and its card has a button that copies it: `#community/…`, `#topic/…`, `#kitchen/…`, `#toilets/3`, `#art/…`, `#place/hall-2`, `#boat/…`, `#wheels/4`, `#hidden/…`, `#rules`, `#ritual/…`, `#game/…`, `#show/where-photos-are-fine`, `#agora`, `#show/toilets`, and one word per service: `#info/2`, `#care/1`, `#night-safety/3`, `#sauna/1`. `#show/night-safety` also draws the lanes kept free for a fire engine, `#show/step-free` the step-free routes. Both are worked out from the paved ground on the map and nobody has checked them on site. What somebody adds lives only in their own browser, so it has none.
- There is one selector. `#show/…` opens a service with its colours on the map (`#show/first-aid`, `#show/festival-shuttle`) or a view of the whole ground (`#show/crowds`, `#show/noise`), and hides the other labels. Older `#layer/…` links still work. `#shuttle/…` and `#stop/…` open one shuttle or stop. How far wifi reaches and how loud a stage is are assumptions, see `wifi` and `LOUD` in `layers.js`.
- `#circle/title/x-y` opens a conversation or stage. If it is not there, `recall` in `crowd.js` lets it form again on that spot, but only with a title from our word lists, never with words from the link.
- `#handle` opens the card of a coordinator or guest (`#wslyvh`), `#name-from-town-number` that of an invented person. The card has a button that copies the link.
- `#imagine`, `#question`, `#later` and `#project/…` open the pages about what it is for. `?what=2020` carries changed assumptions, one digit each in the order of `BELIEVE`.
- `?seed=word` grows another ground and other people. No seed means `unfork`. The link also carries the number of people (`people`) and the moment (`at`, hours since Monday 00:00) when they are not the usual ones.
- The same seed, number of people and moment open as the same gathering in every browser: `EXACT` in `site.js` replaces the parts of `Math` that browsers round differently, and `anew` in `crowd.js` puts everything back before a week is lived through. Use neither `Math.random` nor the real clock in `site.js` or `crowd.js`. Once it plays, each screen goes its own way, because steps follow the speed of the device. Communities somebody adds stay in their own browser and change the result there.
- Changing the code or the word lists changes what a seed grows.
