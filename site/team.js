// The core coordinators: Tree, then the people from Tree's public post, then special guests.
// n: handle, exactly as they write it. name: the name they show in public next to the handle. x: their X profile. about: a line put together from what they say about themselves there (read in December 2026).
// in: true once they are really taking part. guest: true for a special guest. with: the community they belong to, spelled as in communities.js; they sleep at its camp. Whoever has no line has no public profile we could be sure of: do not invent one.
// from: where the line comes from, if not from X. carries, gear, runs: what somebody has with them in the simulation, how it is drawn, and that they hurry. wears: the colour of their clothes. loves: a service they go to whenever it is open. bed: the hour they go to sleep. All of these are made up, and the card says so.
window.TEAM = [
  { n: '@convivialtree', name: 'Tree', x: 'convivialtree', in: true, rides: 'euc', about: 'Anarcho-convivialist. Co-founder of Web3Privacy Now, ETHBrno and Gwei.cz. Misses the agoras where people gathered, debated and made sense of the world.' },
  { n: '@KeenOfCoin', name: 'Coinmandeer', x: 'KeenOfCoin', with: 'Degen Grupa', about: 'Web3 interface designer and vibecoder, crypto fundamentalist and privacy seeker. Part of Web3Privacy Now.' },
  { n: 'cryptomario' },
  { n: '@iandreeacia', name: 'cia', x: 'iandreeacia', about: 'Community, events and growth. Believes that radical empathy is the new rebellion.' },
  { n: '@mr_ligi', name: 'ligi', x: 'mr_ligi', about: 'Part of c-base, the Department of Decentralization and the Ethereum Foundation. Would rather repair a thing than throw it away.' },
  { n: '@robdotrego', name: 'Robert de Groot', x: 'robdotrego', about: 'Worries about your privacy. With Web3Privacy Now, and before that with Swarm and the Fair Data Society.' },
  { n: '@jensei_', x: 'jensei_', about: 'With Web3Privacy Now. Sees privacy as infrastructure for freedom, and DAOs as key to the alignment problem.' },
  { n: '@TMIYChao', name: 'Mario Havel', x: 'TMIYChao', about: 'Protocol work at the Ethereum Foundation, free software and cats. Building the Bordel community.' },
  { n: '@Domi_Zas', name: 'Dominik Zastávka', x: 'Domi_Zas', about: 'Works on large events and Web3 conferences around the world.' },
  { n: '@kvbik', name: 'Santiago Alto', x: 'kvbik', about: 'Bikes and pythons. A regular at ETHPrague.' },
  { n: '@LenklaH', name: 'Lenkla', x: 'LenklaH', about: 'Culture explorer, for things that are sustainable, collective, transparent and open. PeopleOps, with Powerhouse, MakerDAO and CPH Ethereum in the bio.' },
  { n: 'niclaz' },
  { n: '@BabyBitProd', name: 'BabyBit', x: 'BabyBitProd', about: 'Neo-cypherpunk, filmmaker, art director and designer. Co-founder of ETHRome, core team at urbe.eth and Web3Privacy Now.' },
  { n: '@wslyvh', name: 'Wesley', x: 'wslyvh', about: 'Indie maker for open source and privacy. Makes Paperweight and In the Open.' },
  { n: 'ajs' },
  { n: '@_czepluch', name: 'jacob', x: '_czepluch', about: 'Developer advocate for Solidity at Argot. Also with Protocol Berg, the Department of Decentralization and CPH Ethereum.' },
  { n: '@_franzihei', name: 'franzi', x: '_franzihei', about: 'Ethereum Foundation and the Department of Decentralization. Loves free software, privacy and decentralization.' },
  { n: 'q9f' },
  { n: '@DusanKmetyo', name: 'OneBeerShow', x: 'DusanKmetyo', about: 'Points to cryptobyte.cz from their profile.' },
  { n: '@jacobjelen', name: 'Jacob Jelen', x: 'jacobjelen', about: 'Product manager at Confirmo, designer, nerd and idealist.' },
  { n: '@ManuAlzuru', name: 'Manu Alzuru', x: 'ManuAlzuru', about: 'Humanist, lovepunk, engineer, DJ and optimist. Founder of ETHBarcelona and Block Ravers.' },
  { n: '@mbauwens', name: 'Michel Bauwens', x: 'mbauwens', about: 'Peer and commoner. Follows what grows out of peer-to-peer and the commons, with the P2P Foundation wiki.' },
  { n: 'Matesak', with: 'Degen Grupa' },
  { n: '@chrishobcroft', x: 'chrishobcroft', guest: true, with: 'Uncloud Open Research', about: 'Works for everyone, by their own account. On X since June 2007.' },
  { n: '@geerlingguy', name: 'Jeff Geerling', x: 'geerlingguy', guest: true, runs: true, gear: 'gps', from: 'website', carries: 'an atomic clock in a backpack, with a GPS antenna to keep it on time. Its light blinks once a second', about: 'Author, developer and maker. Deep in open source, from Linux and Ansible to the Raspberry Pi, and builds very precise clocks that take their time from GPS.' },
  { n: '@nicksvyaznoy', name: 'Mykola Siusko', x: 'nicksvyaznoy', guest: true, with: 'Web3Privacy Now', gear: 'records', wears: '#17181b', loves: 'cinema', bed: 3, from: 'profiles on GitHub and X', carries: 'a shoulder bag full of records', about: 'Anti-surveillance activist and one of the founders of Web3Privacy Now. Out to cure surveillance capitalism, after ten years of serving it in advertising. Used to be a DJ and run a label, and can sit through an eight-hour film with ease.' },
  { n: '@post_polar_', name: 'Paul Dylan-Ennis', x: 'post_polar_', guest: true, wears: '#f5b921', about: 'Calls themself polarAGI on X, a “nom d’electrique”, and asks open questions about Ethereum culture.' },
];
