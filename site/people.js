// Words. Every person here is invented. The first eight themes are Tree's own list; the ninth keeps room for everyone who fits none of them.
window.WORDS = {
  week: { // hours count from Monday 00:00, so Wednesday 09:00 is 2 * 24 + 9
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'Monday', 'Tuesday'],
    start: 7.5, open: 2 * 24 + 9, close: 6 * 24 + 20, end: 8 * 24 + 21, hours: 9 * 24, // the first coordinator, the opening, the end, the last one out after two days of packing up
    look: 3 * 24 + 14, // when the page opens: Thursday, 14:00
    jobs: { wc: 'Putting up the toilets', water: 'Connecting the water', food: 'Building a kitchen', shower: 'Plumbing the showers', power: 'Raising the solar panels', aid: 'Setting up first aid', boat: 'Laying the planks of the jetty', agora: 'Carrying the steps of the agora' },
    undo: { wc: 'Taking the toilets away', water: 'Draining the water tanks', food: 'Taking a kitchen apart', shower: 'Rolling up the hoses', power: 'Packing the solar panels', aid: 'Folding up first aid', boat: 'Taking up the jetty, plank by plank', agora: 'Carrying the agora out of the hall' },
    pack: ['Loading the last truck but one', 'Whose jacket is this?', 'Rolling up cable', 'Finding every tent peg', 'Cooking whatever is left', 'Raking the fire pits', 'Sorting the bins one more time', 'Carrying tables back', 'Who drives past Vienna?', 'What do we do differently next time?', 'Washing two hundred bowls', 'Combing the lawn for bottle caps', 'Taking down the lights', 'Giving away the last bread'],
    build: ['Unloading the first truck', 'Counting tent pegs', 'Who has the long ladder?', 'Pulling cable to the far lawn', 'Painting signs', 'Where should the kitchen face?', 'Hanging lights along the road', 'Raising a mast for the mesh', 'Sorting borrowed tools', 'Carrying tables into the halls', 'Benches out of pallets', 'Marking where the fires go', 'Fixing the wheelbarrow', 'Testing the speakers, quietly', 'Straw for the wet corner', 'Bins, and who empties them']
  },
  full: 15000, // at this many people every community is here; with fewer people fewer communities come, about 16 people each
  first: ['Sovereign Engineering', 'FIPS', 'TollGate', 'Blossom', 'Marmot', 'Zapstore', 'Bordel', 'Degen Grupa', 'LunarDAO', 'DarkFi', 'Department of Decentralization', 'MeshCore', 'XMPP', 'Fileverse', 'Web3Privacy Now', 'Paralelná Polis'], // these come at any size
  visitors: .2, // share of people who come on their own, from outside; everybody else comes with one of the communities
  visitor: { n: 'External visitors', c: '#8f968f' }, // what they wear on the map: plain grey, no scarf
  bands: ['#ffffff', '#22262b', '#ff5a36', '#ffd62e', '#19b5a5', '#2b6cff', '#f0439a', '#7bd043', '#8d5bff', '#8a4b2a', '#8fd3ff', '#ffb27a'], // scarf colours: each community gets one, and wears it on its flag too
  town: .33, // share of people who sleep in a hotel in town instead of on the ground: 0 = nobody, 1 = everybody. A guess, change it freely.
  groups: [
    { n: 'Sovereign infrastructure', c: '#2b6cff', about: 'Mesh networks, self-hosting, naming, 3D printing, off-grid power, convivial tools.',
      does: ['keeps a mesh network running across 40 rooftops', 'repairs small wind turbines', 'hosts email for a village choir', 'prints spare parts for old tractors', 'runs a relay from a spare room', 'wires off-grid cabins'],
      shows: ['set up a router that shares the neighbour’s internet', 'solder without burning a finger', 'read a wiring diagram', 'point an antenna at the next hill'],
      asks: ['how a street can own its own network', 'who fixes the internet when nobody is paid to', 'how small a power grid can be'] },
    { n: 'Sovereign economics', c: '#ff8a1f', about: 'Bitcoin, privacy currencies, mutual aid, co-ops, prediction markets, gift networks.',
      does: ['runs a repair shop that takes bitcoin and eggs', 'keeps the books for a housing co-op', 'started a mutual aid fund after a flood', 'studies prediction markets and distrusts most of them', 'teaches self-custody to pensioners', 'organises a monthly swap market'],
      shows: ['keep a wallet safe without a bank', 'split a bill between forty people', 'fix a punctured tyre in exchange for soup', 'read a co-op’s books'],
      asks: ['whether a gift economy survives strangers', 'what we owe each other when nobody is counting', 'how to live without a bank'] },
    { n: 'Sovereign communication and identity', c: '#f0439a', about: 'Nostr, ActivityPub, AT Protocol, encrypted messaging, peer-to-peer, pseudonymity.',
      does: ['works on an encrypted messenger in the evenings', 'moderates a small federated server', 'has published under a pseudonym for eleven years', 'builds peer-to-peer tools for journalists', 'writes a chat client nobody asked for', 'still sends postcards'],
      shows: ['host a chat for a whole village', 'verify a key in person', 'move a group off a big platform', 'write a letter worth keeping'],
      asks: ['how to moderate a room nobody owns', 'who you are when nobody can verify it', 'how to leave a platform without losing friends'] },
    { n: 'Sovereign knowledge', c: '#ffd62e', about: 'Publishing that resists censorship, preservation, decentralised search, alternative education.',
      does: ['scans out-of-print books', 'runs a night school in a former bakery', 'archives websites before they vanish', 'translates repair manuals for free', 'looks after a community library', 'teaches maths outdoors'],
      shows: ['scan a book without breaking its spine', 'run a class with no teacher', 'search a library that has no catalogue', 'translate a manual with a friend'],
      asks: ['what should outlive the server it sits on', 'how to run a school nobody is head of', 'how to search without being watched'] },
    { n: 'Anti-institutional principles', c: '#2a2d34', about: 'Cypherpunk manifesto, crypto-anarchism, agorism, autonomism, left-libertarianism, do-ocracy.',
      does: ['left a law firm to join a commune', 'writes pamphlets and hands them out on trains', 'argues with everyone and means it kindly', 'kept a squatted theatre open for six years', 'reads old manifestos for pleasure', 'has not voted since 1998 and will tell you why'],
      shows: ['write a pamphlet in an hour', 'argue without losing a friend', 'read a law like its author', 'leave a committee politely'],
      asks: ['when a rule is worth keeping', 'what the cypherpunks got wrong', 'what institutions do well, honestly'] },
    { n: 'Security and privacy', c: '#12bfc6', about: 'Threat modelling, opsec, cryptographic tools, resisting surveillance.',
      does: ['teaches journalists to travel with an empty phone', 'finds bugs and reports them politely', 'runs a crypto party in a library every month', 'went to court over one camera', 'explains encryption with padlocks and children', 'sets up phones for people leaving bad homes'],
      shows: ['travel with an empty phone', 'spot a camera in a street', 'make a threat model on a napkin', 'pick a lock, for fun'],
      asks: ['what a normal person really needs to hide', 'how to stay careful without going paranoid', 'who gets hurt when encryption is banned'] },
    { n: 'Coordination without hierarchy', c: '#8d5bff', about: 'DAOs, do-ocracy, consensus, community organising, collective intelligence, exit over voice.',
      does: ['facilitates meetings that end on time', 'left a DAO and wrote down why', 'keeps a 60-person house from arguing', 'organises a festival with no boss', 'maps who can help with what', 'counts consensus hands for fun'],
      shows: ['end a meeting on time', 'read a room before a vote', 'share a kitchen between sixty people', 'say no without a rule'],
      asks: ['who does the dishes when nobody is in charge', 'how many people can agree on something', 'when to leave instead of arguing'] },
    { n: 'Parallel structures and creative practice', c: '#d92525', about: 'Hackerspaces, maker culture, DIY ethics, experimental art, autonomous zones, strange projects.',
      does: ['welds instruments out of radiators', 'live-codes music in abandoned pools', 'holds the only key to a hackerspace fridge', 'builds robots that fail on purpose', 'paints, and is angry about datasets', 'sews tents out of old banners'],
      shows: ['weld a chair', 'live-code a beat', 'sew a tent out of banners', 'make a robot fail nicely'],
      asks: ['how to keep a space open when the rent goes up', 'whether a prank can change a law', 'what to build with a truck of pallets'] },
    { n: 'Outside the list', c: '#ffffff', about: 'Open AI, open science, neighbours, cooks, musicians, and people nobody has thought of yet.',
      does: ['drives a night bus', 'cooks for weddings', 'came because a friend had a spare seat', 'plays accordion in a care home', 'trains small models on home hardware', 'is sixteen and brought two parents'],
      shows: ['cook for a hundred', 'play three chords on anything', 'train a small model on an old laptop', 'start a conversation in a queue'],
      asks: ['what everyone here is so excited about', 'how to make a friend after thirty', 'what people would do with a free year'] }
  ],
  // things people who came on their own start, wherever they like
  open: ['What would you do with a free year?', 'What are you afraid of, and who else is?', 'Who taught you to be kind?', 'What do you miss?', 'Something I have never told anyone', 'What is a person for, now?', 'Thinking together again', 'Two strangers, one bench', 'What did you change your mind about?', 'Who should be here and isn’t?', 'What do we do when we get home?', 'Things that only work with no plan'],
  brings: ['a pot big enough for fifty', 'a guitar with five strings', 'a shoebox of spare radios', 'a question nobody at home will discuss', 'two friends who argue', 'a bag of seeds', 'a soldering iron', 'a chessboard', 'nine blankets', 'a projector and no slides', 'a sourdough starter', 'a tent with room for four more', '80 copies of a zine', 'a telescope', 'a crate of old keyboards', 'a recipe for plum dumplings', 'a bike trailer', 'first aid training', 'a folding table', 'a drum and no plan'],
  names: 'Ilse,Marek,Jonas,Amara,Tomasz,Noor,Bea,Yusuf,Hana,Oskar,Lien,Mateo,Zofia,Idris,Kaja,Rafael,Mina,Jakub,Sanne,Emre,Lucie,Andrej,Priya,Milan,Greta,Tariq,Vera,Anouk,Dario,Eszter,Felix,Ngozi,Radka,Simon,Tove,Viktor,Wanda,Ximena,Yara,Zdenka,moss,null_ptr,Kestrel,oldmodem,Fern,hexa,Pilgrim,salt,Quill,Wren,ferrite,Juniper,nobody,Ash,Lumen,Tin,Ibex,Rook,Maple,static'.split(','),
  tongues: { Ghent: 'Dutch', Brno: 'Czech', Linz: 'German', 'Kraków': 'Polish', Lagos: 'Yoruba', Porto: 'Portuguese', 'Košice': 'Slovak', Leipzig: 'German', Tbilisi: 'Georgian', Vienna: 'German', Ljubljana: 'Slovene', Tartu: 'Estonian', Athens: 'Greek', Istanbul: 'Turkish', 'Montréal': 'French', Graz: 'German', 'Wrocław': 'Polish', 'Žilina': 'Slovak', Cluj: 'Romanian', Oaxaca: 'Spanish', Utrecht: 'Dutch', Ostrava: 'Czech', Olomouc: 'Czech', Passau: 'German', Bologna: 'Italian', Tallinn: 'Estonian', Berlin: 'German', 'Pécs': 'Hungarian', Taipei: 'Mandarin', Nairobi: 'Swahili', Bergen: 'Norwegian', 'Plzeň': 'Czech', Zagreb: 'Croatian', Lyon: 'French', Bratislava: 'Slovak' }, // what people from there speak at home, besides English
  towns: 'Ghent,Brno,Linz,Kraków,Lagos,Porto,Košice,Leipzig,Tbilisi,Vienna,Ljubljana,Tartu,Bristol,Athens,Istanbul,Montréal,Graz,Wrocław,Žilina,Cluj,Oaxaca,Utrecht,Ostrava,Olomouc,Passau,Bologna,Tallinn,Berlin,Pécs,Taipei,Nairobi,Bergen,Plzeň,Zagreb,Lyon,Bratislava,a village without a shop'.split(','),
  // what stages are called; whoever raises one names it
  stages: ['The loud question', 'Songs from everybody’s home', 'Things I got wrong', 'First time on a stage', 'Unfinished ideas', 'Anyone with a verse', 'The slow argument', 'What my town figured out', 'Ten strangers, one song', 'Show us what you built', 'Nobody’s keynote', 'Ask me why I left', 'The long table', 'Two people who disagree', 'Until the batteries die', 'Where do we go next?'],
  // what everybody needs. slots = how many are served at once, time = how long each takes, in seconds of simulation (1 second = 2 festival minutes)
  services: {
    food: { n: 'Food', one: 'Kitchen', c: '#a8480f', slots: 3, time: [.6, 1.4] },
    wc: { n: 'Toilets', one: 'Toilets', c: '#17695b', slots: 6, time: [1.1, 2.5] },
    water: { n: 'Drinking water', one: 'Drinking water', c: '#1c66b8', slots: 4, time: [.4, .9] },
    shower: { n: 'Showers', one: 'Showers', c: '#6a4bb0', slots: 6, time: [2, 4] },
    aid: { n: 'First aid', one: 'First aid', c: '#1d7f3c', slots: 3, time: [5, 14] },
    power: { n: 'Charging', one: 'Charging', c: '#5b5320', slots: 9, time: [6, 14] }
  },
  rides: { bike: ['bicycle', .13, 2.3], scooter: ['scooter', .08, 2], euc: ['electric unicycle', .04, 2.6] }, // name, share of people who have one, how many times faster than walking
  agora: ['What should a gathering owe its neighbours?', 'Who decides here, and how do we change it?', 'What did you unlearn this week?', 'Which tool would you never give up?', 'What are we building that will outlive us?', 'Tell us what you need', 'What went wrong today?', 'What would you hand to a stranger?', 'Where should this happen next?', 'What do we do about the ones who are not here?', 'Two minutes each, anybody', 'What is worth keeping secret?', 'How do we pay for what belongs to everyone?'],
  boats: { pedal: ['Pedal boat', ['Nonce', 'Duck typing', 'Slow consensus', 'Left pad', 'Soft fork', 'Rubber duck', 'Low tide']], flat: ['Flatboat', ['The long way round', 'No fixed address', 'Room for one more', 'Drift']] },
  wheels: { van: ['Camper van', 'camper van'], caravan: ['Caravan', 'caravan'], truck: ['House truck', 'truck with a house on it'], atego: ['Lubošův Atego', 'Lubošův Atego', true] },
  // art stations: name, shape, what anybody may do there, and what goes on at them
  art: [
    ['The long wall', 'wall', 'A wall to paint. Paint over anyone, but photograph it first', ['Painting over the painting', 'One wall, forty hands', 'A mural with no plan', 'Mixing colours from soil']],
    ['Scrap totem', 'totem', 'Bolt on something broken. It has to stay standing', ['Welding for beginners', 'Where does this keyboard go?', 'Higher, but carefully', 'Robots that fail on purpose']],
    ['Loom for many hands', 'loom', 'Weave one row, tell one story', ['One row, one story', 'Weaving old network cable', 'A flag for nobody', 'Mending what you brought']],
    ['Light garden', 'garden', 'Plant a lamp. They come on after dark', ['Programming a flower', 'Lamps from jam jars', 'Soldering fireflies', 'Which colour is quiet?']],
    ['Wind machines', 'wind', 'Things that move when nobody pushes', ['Balancing a whirligig', 'Listening to the wind', 'Cutting blades from tin', 'It turned, for a second']],
    ['Mirror field', 'mirror', 'Look for yourself, find somebody else', ['Drawing the stranger opposite', 'A portrait with no phone', 'Reflections, moved by hand', 'Who is that behind you?']],
    ['Ring walk', 'rings', 'Walk through and say one true thing', ['One true thing, out loud', 'Tuning the rings', 'Singing through hoops', 'Slowly, and then back']],
    ['The very big chair', 'chair', 'Climb up. You may speak for as long as you sit', ['A throne for everybody', 'Sit, speak, climb down', 'Sanding the armrest', 'Poems from up there']],
    ['The wall of letters', 'wall', 'Write a letter to anyone, large enough to read from the path', ['Dear stranger', 'Letters to people who left', 'Spelling does not matter', 'Dear me, in ten years']],
    ['Radio graveyard', 'totem', 'Take a part, leave a part. Some of it still talks', ['What is this part for?', 'It still receives something', 'Burying a printer', 'Antenna made of forks']],
    ['Lantern patch', 'garden', 'Make a lantern, leave it for whoever comes at night', ['Folding paper lanterns', 'A lamp for somebody else', 'Wax, wick, patience', 'Colours for the small hours']],
    ['Tin forest', 'wind', 'Hang something that makes a sound', ['Tuning the spoons', 'A bell from a gas bottle', 'Listening with eyes closed', 'Loud enough, thank you']]
  ],
  // what a stage turns into once it is dark
  parties: ['Techno until somebody finds the switch', 'Dance to somebody typing', 'Dub in the dark', 'Bring your own record', 'Disco with a dead battery', 'Bass under the trees', 'Cumbia, then drum and bass', 'Everybody gets one song', 'Slow dancing for shy people', 'Generator rave', 'Polka, but faster', 'Sunrise set'],
  // the kitchens: name, what they serve; the first few never close
  kitchens: [['The night kitchen', 'Soup, bread and tea, all night'], ['Coffee that never ends', 'Coffee, tea, something sweet'], ['Big pot', 'One stew, always vegan, bowls to wash yourself'], ['Potatoes from the fire', 'Baked potatoes, butter, dill'], ['Dumplings by hand', 'Dumplings, sweet and salty'], ['Rice and curry', 'Two curries, one of them hot'], ['Bread and spreads', 'Wood-oven bread with whatever people brought'], ['Falafel', 'Falafel, pickles, flatbread'], ['Pancakes', 'Pancakes, thin ones'], ['Noodle bar', 'Broth, noodles, greens'], ['Goulash', 'Goulash, and a vegan goulash'], ['Breakfast club', 'Porridge, eggs, fruit'], ['Pizza from a trailer', 'Pizza, baked in a trailer'], ['Salads and fruit', 'Things that grew nearby'], ['Beans and tortillas', 'Beans, tortillas, salsa'], ['Grilled cheese', 'Cheese, bread, fire'], ['Leftovers', 'Whatever the other kitchens have too much of'], ['Ice and lemonade', 'Cold things for hot days']],
  // what somebody can start; size = how many usually sit down
  kinds: {
    ask:   { n: 'Ask something', size: [5, 11], ph: 'What would you do with a free year?' },
    cook:  { n: 'Cook', size: [8, 18], ph: 'Soup for sixty, bring a bowl', t: ['Soup for sixty, bring a bowl', 'Bread from last night’s dough', 'Dumplings: many hands needed', 'Coffee until the beans run out', 'The kitchen that never closes', 'Pickles from nine countries', 'Potatoes in the fire', 'Breakfast for whoever is awake', 'Goulash, and a vegan goulash', 'Somebody has a waffle iron', 'Peel carrots, hear stories', 'Tea from everywhere', 'Fermenting things safely', 'Pancakes until noon, or later', 'One pot, fourteen opinions'] },
    play:  { n: 'Play music', size: [7, 16], ph: 'Anything with strings', t: ['Anything with strings', 'Songs everyone half remembers', 'Drums, slowly getting louder', 'A choir that started an hour ago', 'Accordion versus laptop', 'Quiet guitar, loud crickets', 'Learn one song in Georgian', 'Bring something that makes noise', 'A fiddle and a drum machine', 'Humming, then harmony', 'Songs your grandparents sang', 'Four chords, no leader'] },
    show:  { n: 'Show how', size: [5, 11], ph: 'Learn to solder in twenty minutes', t: ['Learn to solder in twenty minutes', 'Lock picking for beginners', 'Encrypt a letter by hand', 'Sharpen your knives here', 'First aid for people who travel', 'Set up your own node together', 'Chess against the whole table', 'Read a contract like a lawyer', 'Graft an apple tree', 'Tie knots that hold', 'Fix a laptop that won’t start', 'Bind a book in an hour', 'Listen to satellites', 'Spot a phishing mail', 'Bake without an oven'] },
    build: { n: 'Build', size: [5, 12], ph: 'A shade roof out of pallets', t: ['Raising a mast for the mesh', 'A shade roof out of pallets', 'Fixing bikes, fixing phones', 'Solar oven, second attempt', 'Printing the missing part', 'A library shelf for the lawn', 'A swing from that big tree', 'A radio out of a biscuit tin', 'Benches, because there are never enough', 'A wind turbine from scrap', 'A map of who can help with what', 'Lanterns for the dark corners'] },
    stage: { n: 'Raise a stage', size: [70, 130], ph: 'The loud question' },
    party: { n: 'Throw a party', size: [80, 140], ph: 'Everybody gets one song' }
  }
};
