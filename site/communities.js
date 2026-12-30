// The wish list: communities you could invite, grouped by the vision or project they share. Nobody here has been asked or has confirmed.
// One line per community:  Name | website | what it is.   Add, move or delete lines freely; the map finds each one a spot.
// Third argument = where that kind of camp likes to be: road, trees, water, quiet, power (close to a hall) or open.
// A line can end with "| trees" (or any other word above) if that one community would rather be somewhere else.
// It can also end with "| 2 vans", "| 1 caravan" or "| 1 truck" if they bring homes on wheels. "atego" is one particular truck, Lubošův Atego.
window.VISIONS = [];
(() => {
const V = (theme, name, likes, talk, list) => VISIONS.push({ theme, name, likes, talk, list: list.trim().split('\n').map(l => { const [n, url, about, ...more] = l.split('|').map(s => s.trim()), o = { n, url, about, own: undefined, wheels: [] }; more.forEach(w => { const m = w.match(/^(\d) (van|caravan|truck|atego)s?$/); if (m) for (let i = +m[1]; i--;) o.wheels.push(m[2]); else o.own = w; }); return o; }) });

// ---- 0 Sovereign infrastructure
V(0, 'Mesh networks', 'road', ['Who repairs the internet when nobody is paid to?', 'What if your street owned its network?', 'A phone network for one valley', 'Climbing roofs without falling off them', 'Text messages with no operator'], `
Freifunk | freifunk.net | Free community Wi-Fi networks in Germany
guifi.net | guifi.net | Community-owned network that began in rural Catalonia
NYC Mesh | nycmesh.net | Community-owned network in New York
FunkFeuer | funkfeuer.at | Free wireless networks in Austria
CZFree.Net | czfree.net | Czech community wireless network
LibreMesh | libremesh.org | Firmware framework for community meshes
Meshtastic | meshtastic.org | Off-grid messaging over cheap LoRa radios
Reticulum | reticulum.network | Networking stack that runs over almost any medium
AREDN | arednmesh.org | Emergency data network run by radio amateurs
Battle of the Mesh | battlemesh.org | Yearly meet-up that pits mesh protocols against each other
OpenWrt | openwrt.org | Free operating system for routers
MeshCore | meshcore.io | Off-grid, encrypted text messages over small radios
MeshCore v Česku | meshcore.cz | The Czech MeshCore community and its wiki
CZMesh | czmesh.cz | Czech Meshtastic users | trees
Fédération FDN | www.ffdn.org | Non-profit internet providers in France
Wireless Leiden | www.wirelessleiden.nl | A volunteer wireless network in a Dutch city
Sarantaporo.gr | www.sarantaporo.gr | A community network in Greek mountain villages | trees
AlterMundi | altermundi.net | Community networks from rural Argentina | trees
Zenzeleni | zenzeleni.net | A community-owned internet provider in rural South Africa
Toronto Mesh | tomesh.net | Peer-to-peer networks for neighbourhoods
Philly Community Wireless | phillycommunitywireless.org | Community-run Wi-Fi in Philadelphia
Seattle Community Network | seattlecommunitynetwork.org | A community-run mobile network
dn42 | dn42.dev | A practice internet run by hobbyists | quiet
FIPS | fips.network | An encrypted mesh that runs over any connection
TollGate | tollgate.me | Neighbours selling each other Wi-Fi for tiny bitcoin payments
Český radioklub | www.crk.cz | Czech amateur radio operators | trees
The Things Network | thethingsnetwork.org | Open network for small sensors, shared by the people who put up its antennas
Blackbox | blackbox.host | Offline kit with local AI, mesh radio and payments`);
V(0, 'Names and routing', 'quiet', ['Who gave the internet its phone book?', 'A name nobody can take from you', 'Routing around a border', 'Peers without addresses'], `
Handshake | handshake.org | Decentralised naming and certificate authority
GNUnet | gnunet.org | GNU’s framework for secure peer-to-peer networking
OpenNIC | opennic.org | Hobbyists running an alternative DNS
Yggdrasil | yggdrasil-network.github.io | End-to-end encrypted IPv6 network
libp2p | libp2p.io | Modular peer-to-peer network stack
iroh | iroh.computer | Peer-to-peer connections for any app
Namecoin | www.namecoin.org | Names without a registrar, since 2011`);
V(0, 'Storage without owners', 'road', ['What should outlive the server it sits on?', 'Paying strangers to remember', 'Find it by what it is, not where it is', 'Can a web page have no home?', 'What we would delete if we could'], `
Protocol Labs | protocol.ai | Network behind IPFS, Filecoin and libp2p
IPFS | ipfs.tech | Finding files by their content, not their location
Filecoin | fil.org | Decentralised storage market
Arweave | arweave.org | Network for storing data permanently
Swarm | ethswarm.org | Decentralised storage and communication
Holochain | holochain.org | Framework for peer-to-peer apps
Pear | pears.com | Peer-to-peer app runtime
Veilid | veilid.com | Private peer-to-peer app framework
Freenet | freenet.org | Platform for apps no company controls
WebTorrent | webtorrent.io | Streaming torrents in the browser
Syncthing | syncthing.net | Keeps files in sync between your own devices
DWeb | getdweb.net | Gatherings for people building a decentralised web | trees
Hyphanet | www.hyphanet.org | The original Freenet, still running
Peergos | peergos.org | Encrypted, peer-to-peer files and social space
Freedom Browser | freedombrowser.eth.limo | Open-source browser with Swarm and IPFS built in`);
V(0, 'Local-first software', 'trees', ['Software that works in a forest', 'Two people edited the same line. Now what?', 'Your notes should outlive the company', 'Syncing over a walk and a handshake'], `
Ink & Switch | inkandswitch.com | Independent lab for tools for thought
Automerge | automerge.org | Library for collaborative local-first apps
Willow | willowprotocol.org | Peer-to-peer protocols for syncable data
Earthstar | earthstar-project.org | Storage for private, offline-first apps
p2panda | p2panda.org | Building blocks for peer-to-peer apps
Anytype | anytype.io | Notes and databases that stay on your device
Local-First Software | lofi.so | Meetups and a community for local-first builders
Yjs | yjs.dev | Shared editing for any app
Spritely Institute | spritely.institute | Decentralised, consent-based networked software | quiet
Logseq | logseq.com | Open notes that live on your own device
Joplin | joplinapp.org | Open note-taking with end-to-end encryption
LocalSend | localsend.org | Send files to devices near you
Solar Protocol | solarprotocol.net | A web network that follows the sun
Urbit | urbit.org | A personal server and network, rebuilt from scratch | road`);
V(0, 'Self-hosting', 'power', ['Host your village’s email and stay sane', 'Backups: a support group', 'Whose computer is the cloud?', 'What runs in your cupboard?'], `
YunoHost | yunohost.org | Makes running your own server manageable
Nextcloud | nextcloud.com | Self-hosted files and collaboration
Framasoft | framasoft.org | French association for free, ethical services
Dappnode | dappnode.com | Run your own blockchain node at home
servus.at | servus.at | Net culture and hosting collective in Linz
Open Home Foundation | openhomefoundation.org | Private, local smart homes
FreedomBox | freedombox.org | A private server for people who are not experts
Immich | immich.app | Your photos on your own server
Pi-hole | pi-hole.net | Blocks ads for a whole home network
Start9 | start9.com | Personal servers anyone can run
Turris | www.turris.com | Open routers made in Czechia
Zulip | zulip.com | Open, organised team chat
Uncloud Open Research | | Thinkers and hackers rebuilding the web on a decentralised backbone`);
V(0, 'Off-grid and low-tech', 'trees', ['How small can a power grid be?', 'A website that sleeps when it is cloudy', 'Tools that make us capable, tools that make us tenants', 'Computing with what is already there', 'What is enough?'], `
Libre Solar | libre.solar | Open building blocks for DC energy
Low-tech Magazine | solar.lowtechmagazine.com | Solar-powered magazine about simpler technology
Permacomputing | permacomputing.net | Computing with care for materials and energy
Hundred Rabbits | 100r.co | Software studio aboard a sailboat | water
Open Source Ecology | opensourceecology.org | Open blueprints for the machines a village needs
Appropedia | appropedia.org | Wiki for sustainability and appropriate technology
Wind Empowerment | windempowerment.org | Small wind turbines, built locally
L'Atelier Paysan | www.latelierpaysan.org | Farmers who build their own tools
Farm Hack | farmhack.org | Open tools for resilient farming
OpenEnergyMonitor | openenergymonitor.org | Open tools for measuring energy | power
REScoop.eu | www.rescoop.eu | A federation of citizen energy co-ops
Som Energia | www.somenergia.coop | A renewable energy co-op in Spain
Permakultura (CS) | www.permakulturacs.cz | The Czech permaculture association
Nea Guinea | neaguinea.org | Teaches small wind turbines, solar and self-reliance from Greece`);
V(0, 'Open hardware', 'power', ['Printing the missing part', 'A laptop you can take apart', 'Who is allowed to fix this?', 'Launch your own satellite, slowly', 'Plastic in, chair out'], `
RepRap | reprap.org | The 3D printer that prints its own parts
Prusa Research | prusa3d.com | 3D printers from Prague
MNT Research | mntre.com | Open hardware laptops
PINE64 | pine64.org | Community-driven open devices
Fairphone | fairphone.com | Phones built to be repaired
Precious Plastic | preciousplastic.com | Open machines for recycling plastic
Libre Space Foundation | libre.space | Open source in space
WikiHouse | wikihouse.cc | Digitally made building system anyone can use
OpenStructures | openstructures.net | Modular design on a shared grid
Open Source Hardware Association | oshwa.org | Looks after what "open hardware" means
Bitaxe | www.bitaxe.org | An open-source bitcoin miner for the desk
Tropic Square | www.tropicsquare.com | An open, auditable security chip from Prague
VORON Design | www.vorondesign.com | A community designing its own 3D printers
KiCad | www.kicad.org | Open software for designing circuit boards
FreeCAD | www.freecad.org | Open 3D modelling for real objects
e-NABLE | enablingthefuture.org | Volunteers 3D printing free hands and arms
Sensor.Community | sensor.community | Air sensors built and hosted by citizens
Safecast | safecast.org | Open radiation and environment data
RoboDoupě | robodoupe.cz | A Czech robotics community
apertus° | apertus.org | Open cinema camera made by the people who film with it
My Human Kit | myhumankit.org | Disabled people and makers build their own aids together
Open Source Medical Supplies | opensourcemedicalsupplies.org | Checked designs for medical things you can make locally`);
V(0, 'Free software', 'road', ['How do you fork a friendship?', 'Who maintains the thing everyone needs?', 'First patch, held by many hands', 'Thirty years of mailing lists', 'Leaving Big Tech one app at a time'], `
Debian | debian.org | Volunteer-made operating system
Free Software Foundation Europe | fsfe.org | People and policy for software freedom
GNU | gnu.org | The free operating system project, since 1983
NixOS | nixos.org | Reproducible builds and systems
KDE | kde.org | Community making free desktop software
GNOME | gnome.org | Free, independent desktop
Codeberg | codeberg.org | Community-led home for code
Radicle | radicle.xyz | Peer-to-peer code collaboration
OpenAlt | openalt.org | Czech community and conference for open tech
Blender | blender.org | Free 3D creation suite
Software Freedom Conservancy | sfconservancy.org | Non-profit home for free software projects
Arch Linux | archlinux.org | A simple Linux built by its users
GNU Guix | guix.gnu.org | Reproducible systems, all free software
The Document Foundation | www.documentfoundation.org | The home of LibreOffice
VideoLAN | www.videolan.org | The people behind VLC
Thunderbird | www.thunderbird.net | Free email from a community project
Forgejo | forgejo.org | A self-hosted home for code
Ladybird | ladybird.org | An independent web browser from zero
Godot | godotengine.org | A free game engine
Krita | krita.org | Free painting software
LinuxDays | www.linuxdays.cz | A free Linux conference in Prague
InstallFest | www.installfest.cz | A Czech open-source weekend
Pyvec | pyvec.org | Supports the Czech Python community
FOSDEM | fosdem.org | Europe's big free software weekend`);
V(0, 'Linux and open-source foundations', 'road', ['Who pays for the thing everybody uses?', 'My first kernel patch, sent back twice', 'Why do you use that desktop?', 'A foundation is a garage with a lawyer', 'Installing it on whatever you brought'], `
Linux Foundation | www.linuxfoundation.org | A home for Linux and many other open projects
Omarchy | omarchy.org | A ready-made Linux desktop, built on Arch and Hyprland
Hyprland | hypr.land | A tiling window manager for Linux that likes to look good
Fedora | fedoraproject.org | Community-built Linux for laptops, servers and clouds
openSUSE | www.opensuse.org | Free Linux systems in several flavours
Gentoo | www.gentoo.org | A flexible Linux you put together yourself
Alpine Linux | alpinelinux.org | A very small Linux
Linux Mint | www.linuxmint.com | An easy, comfortable Linux desktop
elementary OS | elementary.io | A thoughtful, ethical desktop
Asahi Linux | asahilinux.org | Linux for Apple’s own chips
Linux From Scratch | www.linuxfromscratch.org | A book that shows how to build your own Linux
FreeBSD | www.freebsd.org | A free Unix-like system for servers and desktops
OpenBSD | www.openbsd.org | A free Unix-like system, careful about security
Apache Software Foundation | apache.org | Volunteers looking after hundreds of projects
Eclipse Foundation | www.eclipse.org | A vendor-neutral home for open-source projects
Free Software Foundation | www.fsf.org | Works for the freedom to use, study, share and change software
Open Source Initiative | opensource.org | Looks after the definition of open source
Software in the Public Interest | www.spi-inc.org | A non-profit home for projects such as Debian
NumFOCUS | numfocus.org | Supports open code for better science
Python Software Foundation | www.python.org/psf-landing | The people behind the Python language
Rust Foundation | rustfoundation.org | Supports the Rust language and those who maintain it
Mozilla Foundation | www.mozillafoundation.org | Works for an open internet
OpenUK | openuk.uk | Speaks up for open technology in Britain`);
V(0, 'Community servers', 'quiet', ['Who do you trust with your email?', 'Twenty years of keeping a server alive', 'What we do when the police write to us', 'Feminist servers: tea, cables, care', 'Small, slow and still online'], `
NoLog.cz | nolog.cz | Czech collective running private services
Riseup | riseup.net | Email and tools for activists, since 1999
Disroot | disroot.org | Free, private and federated services
Systemli | www.systemli.org | A tech collective for activists in Germany
CHATONS | www.chatons.org | French collectives hosting ethical services
Deuxfleurs | deuxfleurs.fr | A friendly internet on low-power machines
Co-op Cloud | coopcloud.tech | Hosting tools made by tech co-ops
Systerserver | systerserver.net | A feminist server
Anarchaserver | anarchaserver.org | Feminist infrastructure
LEAP | leap.se | Encryption tools for service providers`);
V(0, 'Repair', 'power', ['Bring something broken', 'The right to open your own things', 'A toaster, an hour, three strangers', 'What is really worth fixing?'], `
Restart Project | therestartproject.org | Repair parties, and the right to repair
iFixit | www.ifixit.com | Repair manuals written by everyone
Opravárna | www.opravarna.cz | A Czech network of repairers
Fixit Clinic | fixitclinic.org | Bring a broken thing, take it apart with somebody who has done it before`);

// ---- 1 Sovereign economics
V(1, 'Bitcoin in daily life', 'road', ['Money your grandmother could use without asking anyone', 'Pay for soup without a bank', 'Has anyone here actually lived without a bank?', 'A township that runs on bitcoin', 'Lost keys, true stories'], `
BTCPay Server | btcpayserver.org | Self-hosted bitcoin payments
Trezor | trezor.io | Hardware wallets from Prague
Braiins | braiins.com | Bitcoin mining software from Prague
Vexl | vexl.it | Trade bitcoin with people you know
Jednadvacet | jednadvacet.org | Czech bitcoin meet-ups
BTC Prague | btcprague.com | Large yearly bitcoin event
Bitcoin Ekasi | bitcoinekasi.com | Bitcoin economy in a South African township
My First Bitcoin | myfirstbitcoin.org | Free, open bitcoin education
LNbits | lnbits.com | Open Lightning wallet and accounts system
Geyser | geyser.fund | Crowdfunding in bitcoin
Bitcoin Beach | www.bitcoinbeach.com | A bitcoin economy in a Salvadoran surf town
Bitcoin Jungle | www.bitcoinjungle.app | A bitcoin economy in Costa Rica | trees
BTC Map | btcmap.org | A map of places that take bitcoin
Bitcoin Dada | btcdada.com | Bitcoin education for African women
Einundzwanzig | einundzwanzig.space | The German-speaking bitcoin community
ChainCamp | www.chaincamp.cz | A community bitcoin conference in Czechia
AmityAge | www.amityage.com | Bitcoin education centres
Plan ₿ Academy | planb.academy | Open bitcoin courses
Adopting Bitcoin | adoptingbitcoin.org | A conference about using it for real
Peach | peachbitcoin.com | Buy and sell bitcoin person to person`);
V(1, 'Building bitcoin', 'quiet', ['Reviewing code nobody can roll back', 'Ecash among neighbours', 'Who pays the people who keep it running?', 'Trading with nobody in the middle'], `
Brink | brink.dev | Bitcoin research and development centre
OpenSats | opensats.org | Charity funding open bitcoin work
Bitcoin Design | bitcoin.design | Open design for bitcoin products
Satoshi Nakamoto Institute | nakamotoinstitute.org | Preserves bitcoin’s founding texts
Fedimint | fedimint.org | Community custody for bitcoin
Cashu | cashu.space | Ecash for bitcoin
Bisq | bisq.network | Decentralised bitcoin exchange
Bitcoin Core | bitcoincore.org | The reference bitcoin software
Bitcoin Optech | bitcoinops.org | Explains bitcoin technology to builders
Btrust | www.btrust.tech | Supports open-source developers in the Global South
Vinteum | www.vinteum.org | Funds bitcoin developers in Brazil
Stratum V2 | stratumprotocol.org | An open mining protocol
256 Foundation | 256foundation.org | Open-source mining
SeedSigner | seedsigner.com | Build your own bitcoin signing device
RoboSats | learn.robosats.org | Private person-to-person bitcoin exchange over Tor
Payjoin | payjoin.org | Bitcoin payments that say less about you
Alby | getalby.com | Open lightning wallets and tools
Ideal | ideal.group | Advanced cryptography for a more private bitcoin`);
V(1, 'Private money', 'quiet', ['Cash, but online', 'Why your salary is nobody’s business', 'Paying privately, taxed honestly?', 'Zero knowledge, explained with an orange'], `
Monero | getmonero.org | Private digital money
Zcash | z.cash | Currency built on zero-knowledge proofs
GNU Taler | taler.net | Privacy-friendly electronic payments
Haveno | haveno.exchange | Peer-to-peer exchange for Monero
Tari | tari.com | Protocol for private digital assets
Monero Konferenco | www.monerokon.org | The Monero community's own conference
Feather Wallet | featherwallet.org | A free Monero desktop wallet
BasicSwap | basicswapdex.com | Swap coins directly, with no middleman
Firo | firo.org | A currency built for privacy
Grin | grin.mw | A lightweight private currency
Cake Wallet | cakewallet.com | A wallet that leaves the keys with you
Walletbeat | walletbeat.eth.limo | Independent ratings of Ethereum wallets
Sovright | sovright.com | Tools for choosing who sees your data; began with Zcash`);
V(1, 'Mutual aid and local money', 'trees', ['What do we owe each other when nobody is counting?', 'Can a gift economy survive this many strangers?', 'A fund for when the river floods', 'One hour of yours for one of mine', 'Free food, no questions'], `
Grassroots Economics | grassrootseconomics.org | Community currencies in Kenya and beyond
Sarafu Network | sarafu.network | Swapping community vouchers
Circles | aboutcircles.com | Money issued by people to each other
TimeBanks | timebanks.org | Trading hours instead of money
Mutual Aid Hub | mutualaidhub.org | Map of mutual aid groups
Food Not Bombs | foodnotbombs.net | Free shared meals as protest | road
Open Food Network | openfoodnetwork.org | Open platform for local food
Basic Income Earth Network | basicincome.org | Research and debate on basic income
Foodsharing | foodsharing.de | People saving food and giving it away
Zachraň jídlo | zachranjidlo.cz | Czech campaign against food waste
Ekumenická akademie | ekumakad.cz | Solidarity economy and fair trade in Czechia
No Name Kitchen | www.nonamekitchen.org | Food and care for people on the move
Community Exchange System | www.community-exchange.org | Local exchange groups around the world
Sardex | www.sardexpay.net | A mutual credit network from Sardinia | road
Bread Cooperative | bread.coop | Solidarity tools from a worker co-op | road
Schumacher Center | centerforneweconomics.org | Local currencies and community land | quiet
Duniter | duniter.org | Software behind the Ğ1, a currency its members create in equal shares
Community Forge | communityforge.net | Free sites for local exchange groups and time banks
Mutual Aid Disaster Relief | mutualaiddisasterrelief.org | Solidarity, not charity, after storms and floods
Refugees Welcome | refugees-welcome.net | Finds refugees a room in a shared home, not a camp
Cooperation Town | cooperation.town | Neighbours who buy their food together
Karrot | karrot.world | Tool for groups that save and share food
Solikyl | solikyl.se | Shared fridges on the streets of Sweden
Réseau Accorderie | accorderie.ca | An hour for an hour, in neighbourhoods across Quebec
Broodfonds | broodfonds.nl | Self-employed people who cover for each other when ill
Boston Ujima Project | ujimaboston.com | Neighbours vote on where their shared money goes`);
V(1, 'Co-ops', 'open', ['Buying the house together, for good', 'A platform its drivers own', 'Meetings that end on time', 'One member, one vote, many dishes'], `
Platform Cooperativism Consortium | platform.coop | Helps people start platform co-ops
International Cooperative Alliance | ica.coop | Voice of co-operatives worldwide
Smart | smart.coop | Co-op for freelancers and artists
DisCO | disco.coop | Distributed co-operative organisations
Enspiral | enspiral.com | Network of people doing meaningful work
Sensorica | sensorica.co | Open network for making hardware together
Mietshäuser Syndikat | syndikat.org | Houses that belong to the people living in them
Sdílené domy | sdilenedomy.cz | Czech network of collectively owned houses
habiTAT | habitat.servus.at | Self-managed housing in Austria
Radical Routes | www.radicalroutes.org.uk | A network of radical co-ops in Britain
CoTech | www.coops.tech | Tech co-ops working together
CoopCycle | coopcycle.org | Bike delivery co-ops
Cooperation Jackson | cooperationjackson.org | A solidarity economy in Mississippi
Mondragon | www.mondragon-corporation.com | Worker co-ops from the Basque Country
IWW | www.iww.org | A union for all workers
Microsolidarity | www.microsolidarity.cc | Small groups that look after each other | trees
RIPESS | ripess.org | World network of the solidarity economy
MOBA | moba.coop | Co-operative housing pioneers from central and south-eastern Europe
Exit to Community | e2c.how | How a start-up can end up belonging to its users
Guerrilla Translation | guerrillatranslation.org | Translators who run their own commons-minded co-op
Coopaname | coopaname.coop | Self-employed people in France sharing one co-operative
Cooperativa Integral Catalana | cooperativa.cat | Everything a life needs, organised from below
Community Economies | communityeconomies.org | Researchers of the economies that never make the news`);
V(1, 'Prediction and justice markets', 'road', ['Bet on whether this circle agrees', 'What does the crowd know?', 'A jury of strangers', 'When being right pays, who listens?'], `
Augur | augur.net | Decentralised prediction markets
Manifold | manifold.markets | Playful prediction markets
Metaculus | metaculus.com | Community forecasting
Kleros | kleros.io | Disputes settled by crowd juries
Degen Grupa | | Crypto degens from Plzeň | 1 atego | 1 truck
Samotsvety | samotsvety.org | A small team of forecasters
Seer | seer.pm | An open prediction market
Strato | strato.nexus | A blockchain for finance, prediction markets and games`);
V(1, 'Ethereum and public goods', 'road', ['Funding what everyone uses and nobody pays for', 'What would you fund with no committee?', 'What is Ethereum for, honestly?', 'Vote with your neighbour, not against them', 'Things built once and used by all'], `
Ethereum Foundation | ethereum.foundation | Supports Ethereum’s development
Protocol Guild | protocolguild.org | Funds Ethereum’s core contributors
Gitcoin | gitcoin.co | Funding for public goods
Giveth | giveth.io | Direct donations without a middleman
Octant | octant.app | Community-directed public goods funding
Safe | safe.global | Shared control of on-chain accounts
ENS | ens.domains | Names on Ethereum
Gnosis | gnosis.io | Open financial infrastructure
ETHPrague | ethprague.com | Ethereum builders meeting in Prague
Funding the Commons | fundingthecommons.io | Network for funding shared infrastructure
Web3 Foundation | web3.foundation | Research and grants for a decentralised web
Department of Decentralization | dod.ngo | Berlin collective behind ETHBerlin and Protocol Berg
Devcon | devcon.org | The Ethereum community's conference
EthStaker | ethstaker.org | Help for people running validators at home
ETHGlobal | ethglobal.com | Hackathons around the world
BuidlGuidl | buidlguidl.com | Builders teaching builders
ETHBEAT | ethbeat.org | An independent watchdog, formerly L2BEAT
Commons Stack | commonsstack.org | Tools for funding shared goods
Crypto Commons Association | www.crypto-commons.org | Meets in the Alps about digital commons | trees
1Hive | 1hive.org | A community funding public goods together
Greenpill Network | greenpill.network | Local chapters for regenerative projects | trees
ReFi DAO | refidao.com | Regenerative finance, locally rooted | trees
Security Alliance | securityalliance.org | Volunteers who answer when crypto is hacked
Flashbots | www.flashbots.net | Research into fairer, more private transactions
MetaMask | metamask.io | The wallet many people first meet Ethereum with
1kx | 1kx.capital | Research-driven investors in open networks
Consensys Diligence | diligence.security | Checks smart contracts for holes
ETHPanda | ethpanda.org | Network of Chinese-speaking Ethereum builders
Ethereum Silviculture Society | | Tends public goods the way others tend forests
Zisk | zisk.technology | Open-source tools for zero-knowledge proofs`);
V(1, 'Paying for the commons', 'open', ['Say thank you with money', 'How we got our first grant', 'Transparent budgets, awkward silences', 'Is a donation a job?'], `
Open Collective | opencollective.com | Transparent money for groups
Liberapay | liberapay.com | Recurring donations for creators
NLnet | nlnet.nl | Grants for an open internet
Open Technology Fund | opentech.fund | Supports internet freedom tools
FLOSS/fund | floss.fund | Grants for free software
Sovereign Tech Agency | www.sovereign.tech | German public money for open infrastructure
Open Source Collective | oscollective.org | A fiscal home for open-source projects
Open Source Pledge | opensourcepledge.com | Companies that pay their maintainers
Drips | www.drips.network | Streams money to the software you depend on
Hypercerts | hypercerts.org | Records who did good work and who funded it
Goteo | www.goteo.org | Crowdfunding for the commons
The Commons Conservancy | commonsconservancy.org | A legal home for projects that do not want to found one
GCC | www.gccofficial.org | A fund that keeps the digital commons going`);

// ---- 2 Communication and identity
V(2, 'Nostr', 'road', ['One key, every app', 'Run a relay from your backpack', 'Zapping a stranger', 'What happens when nobody can ban you?'], `
Nostr | nostr.com | Social protocol controlled by its users
Damus | damus.io | Nostr app for iPhone, iPad and Mac
Primal | primal.net | Nostr app with a built-in wallet
nostr.build | nostr.build | Media hosting for Nostr
Coracle | coracle.social | A nostr app built around communities
Sovereign Engineering | soveng.com | Six weeks of building freedom tech together, on an island
Blossom | github.com/hzrd149/blossom | Photos and files kept on open servers, for nostr and beyond
Zapstore | zapstore.dev | An app store run on nostr
YakiHonne | yakihonne.com | Writing and media on nostr
Fountain | fountain.fm | Podcasts that pay their makers
Soapbox | soapbox.pub | Open tools for running your own community
NosFabrica | nosfabrica.com | Webs of trust for nostr`);
V(2, 'The fediverse', 'open', ['How do you moderate a room nobody owns?', 'Leaving a platform without losing your friends', 'Small servers, long friendships', 'Your timeline without an algorithm'], `
Mastodon | joinmastodon.org | Decentralised social network
ActivityPub Rocks | activitypub.rocks | Home of the protocol behind the fediverse
Pixelfed | pixelfed.org | Photo sharing without ads
PeerTube | joinpeertube.org | Video without a central platform
Lemmy | join-lemmy.org | Federated discussion communities
Social Web Foundation | socialwebfoundation.org | Works for a bigger, better fediverse
MastodonCzech | mastodonczech.cz | A Mastodon server for Czech speakers
DarkSheep | darksheep.info | A Czech gateway to Matrix and the fediverse
Mobilizon | mobilizon.org | Events and groups without a platform
Friendica | friendi.ca | A decentralised social network
Misskey | misskey-hub.net | A playful fediverse server from Japan
GoToSocial | gotosocial.org | A small, light fediverse server
Funkwhale | www.funkwhale.audio | Music and podcasts, federated
Castopod | castopod.org | Podcast hosting for the fediverse
Owncast | owncast.online | Run your own live stream
BookWyrm | joinbookwyrm.com | Reading together, without a shop
Bonfire | bonfirenetworks.org | Online spaces a community can own
social.coop | social.coop | A fediverse server run as a co-op
FediForum | fediforum.org | An unconference for the open social web
diaspora* | diasporafoundation.org | One of the first federated networks`);
V(2, 'Open social protocols', 'open', ['Can a feed belong to its readers?', 'Moving house with all your followers', 'Gossip as a protocol', 'What do you only say face to face?'], `
AT Protocol | atproto.com | The open protocol behind Bluesky
Free Our Feeds | freeourfeeds.com | Campaign for social media in public hands
Farcaster | farcaster.xyz | Open social protocol
Lens | lens.xyz | On-chain social layer
Scuttlebutt | scuttlebutt.nz | Gossip protocol for offline-friendly friends | water
Blacksky | blackskyweb.xyz | Community-run tools on an open protocol
Muni Town | muni.town | A collective building the open social web
IndieWeb | indieweb.org | Your own website as your home
Neocities | neocities.org | Free, handmade websites
Gemini | geminiprotocol.net | A small, quiet alternative to the web | quiet
Mask Network | www.mask.io | A portal from social media to an open internet`);
V(2, 'Encrypted messengers', 'quiet', ['Being forgotten on purpose', 'Messages with no account and no number', 'Chatting when the internet is off', 'Letters, radio, relays: how we stayed in touch', 'One chat app to talk to them all?'], `
Signal | signal.org | Private messenger run by a non-profit
SimpleX | simplex.chat | Messenger without user IDs
Briar | briarproject.org | Messaging that works without the internet
Cwtch | cwtch.im | Metadata-resistant messaging
Session | getsession.org | Messenger without phone numbers
Matrix | matrix.org | Open network for secure communication
XMPP | xmpp.org | Open messaging standard
Delta Chat | delta.chat | Secure chat built on email
Jami | jami.net | Peer-to-peer calls and messages
Quiet | tryquiet.org | Team chat with no servers
Berty | berty.tech | Messages without internet or trust in a network
bitchat | bitchat.free | Chat over Bluetooth between nearby phones
Marmot | marmot.build | Encrypted group chats tied to nostr identities
Tox | tox.chat | Peer-to-peer calls and messages
Snikket | snikket.org | Private messaging for your own circle, on XMPP
Jitsi | jitsi.org | Open video calls
OnionShare | onionshare.org | Share files and chat over Tor
Status | status.app | Private messenger, wallet and browser in one`);
V(2, 'Identity you hold yourself', 'quiet', ['Who are you when nobody can verify it?', 'Eleven years under a pseudonym', 'Proving your age and nothing else', 'Signing each other’s keys'], `
Decentralized Identity Foundation | identity.foundation | Standards for identity you control
Solid | solidproject.org | Keep your data in your own store
OpenPGP | openpgp.org | Open standard for encrypted email
GnuPG | gnupg.org | Free encryption and signatures, since the nineties
Keyoxide | keyoxide.org | Prove which accounts are yours
MyData | mydata.org | People in charge of their personal data
BrightID | www.brightid.org | Prove you are one person, without saying who
ZKPassport | zkpassport.id | Prove a fact without showing the passport
Internet Identity Workshop | internetidentityworkshop.com | A long-running identity unconference
human.tech | human.tech | Digital identity and private payments, with people in control
Rarimo | rarimo.com | Prove your age or name without handing it over`);

// ---- 3 Sovereign knowledge
V(3, 'Keeping what matters', 'quiet', ['Books worth copying by hand', 'Saving a website the night before it dies', 'An encyclopedia for a school with no signal', 'What did your grandmother know that you don’t?', 'Shadow libraries: rescue or theft?'], `
Internet Archive | archive.org | Library of the web, books and recordings
Archive Team | wiki.archiveteam.org | Rescues websites before they vanish
Software Heritage | softwareheritage.org | Archive of the world’s source code
Kiwix | kiwix.org | Wikipedia and more, offline
Internet-in-a-Box | internet-in-a-box.org | A library that fits in a pocket
Project Gutenberg | gutenberg.org | Free e-books
Open Library | openlibrary.org | A page for every book
Webrecorder | webrecorder.net | Tools for saving websites whole
ArchiveBox | archivebox.io | Your own web archive
Data Rescue Project | www.datarescueproject.org | Saves public data before it disappears
SUCHO | www.sucho.org | Saves Ukrainian cultural heritage online
LibriVox | librivox.org | Volunteers reading public domain books aloud
Standard Ebooks | standardebooks.org | Carefully made free ebooks
Public Domain Review | publicdomainreview.org | Curiosities that belong to everyone
Monoskop | monoskop.org | A wiki for arts and studies
Long Now Foundation | longnow.org | Thinking in ten thousand years | trees
Video Game History Foundation | gamehistory.org | Keeps old games from vanishing
Stop Killing Games | www.stopkillinggames.com | Games you bought should keep working | road`);
V(3, 'Shared knowledge', 'road', ['Mapping this field together, right now', 'Write the missing article', 'Lend your voice to a small language', 'Who decides what is true?'], `
Wikimedia ČR | wikimedia.cz | The Czech community around Wikipedia
OpenStreetMap | openstreetmap.org | The map anyone can edit
Creative Commons | creativecommons.org | Licences for sharing
Open Knowledge Foundation | okfn.org | Works for open data and knowledge
Common Voice | commonvoice.mozilla.org | Open voice data in many languages
OpenStreetMap.cz | openstreetmap.cz | The Czech mapping community
Humanitarian OpenStreetMap Team | www.hotosm.org | Maps where help is needed
CoMaps | www.comaps.app | Offline maps made by a community
MetaBrainz | metabrainz.org | Open music data
Open Food Facts | world.openfoodfacts.org | What is in your food, made public
iNaturalist | www.inaturalist.org | People recording nature together | trees
OpenAlex | openalex.org | An open index of the world's research
COMMUNIA | communia-association.org | Defends the public domain
Common Crawl | commoncrawl.org | An open copy of the web
The Maintainers | themaintainers.org | For those who keep things going after the launch party`);
V(3, 'Search you control', 'quiet', ['Searching without being watched', 'The web that search engines forgot', 'Finding things by asking people'], `
SearXNG | docs.searxng.org | Private search you can host yourself
Marginalia | marginalia-search.com | Independent search for the small web
YaCy | yacy.net | A search engine run by its users
OpenWebSearch.eu | openwebsearch.eu | An open European web index
Mojeek | www.mojeek.com | An independent search engine`);
V(3, 'Learning without permission', 'trees', ['A school with no headteacher: who has tried it?', 'Teach me the thing you know best', 'What children decided when we let them', 'Unlearning, outdoors'], `
EUDEC | eudec.org | European democratic education community
P2PU | p2pu.org | Learning circles run by peers
Sudbury Valley School | sudburyvalley.org | Self-directed education since 1968
Svoboda učení | svobodauceni.cz | Czech self-directed education
Alliance for Self-Directed Education | www.self-directed.org | Learning led by the learner
Summerhill | www.summerhillschool.co.uk | A century of a school run by its children
Hack Club | hackclub.com | Teenagers making things
Recurse Center | www.recurse.com | A retreat for programmers | quiet
School of Machines | www.schoolofma.org | Art and technology school in Berlin
School for Poetic Computation | sfpc.study | Code, poetry and politics
Czechitas | www.czechitas.cz | Teaches women in Czechia to code | road
Ecoversities | ecoversities.org | Alliance of people and places rethinking what a university is`);
V(3, 'Publishing under pressure', 'open', ['Protecting a source', 'A leak, step by step', 'Reporting from a place without a free press', 'Filming the police and staying safe'], `
Freedom of the Press Foundation | freedom.press | Defends press freedom
SecureDrop | securedrop.org | Lets sources send documents safely
GlobaLeaks | globaleaks.org | Open software for whistleblowing sites
Reporters Without Borders | rsf.org | Defends journalists worldwide
WITNESS | witness.org | Video in defence of human rights
ARTICLE 19 | article19.org | Defends freedom of expression
Bellingcat | www.bellingcat.com | Investigations from open sources
OCCRP | www.occrp.org | Journalists following organised crime
investigace.cz | www.investigace.cz | Czech centre for investigative journalism
Forbidden Stories | forbiddenstories.org | Continues the work of silenced reporters
netzpolitik.org | netzpolitik.org | German reporting on digital freedom
Global Voices | globalvoices.org | Local stories from everywhere
Index on Censorship | www.indexoncensorship.org | Defends free expression
Unicorn Riot | unicornriot.ninja | Independent reporting from the street
GreatFire | greatfire.org | Tracks and gets around Chinese censorship`);

// ---- 4 Anti-institutional principles
V(4, 'Cypherpunks and crypto-anarchists', 'road', ['What did the cypherpunks get wrong?', 'Reading the manifesto out loud', 'Cypherpunks write code. What do the rest of us do?', 'Private by default, public by choice'], `
Paralelná Polis | paralelnapolis.sk | Crypto-anarchist space in Slovakia
Logos | logos.co | Technology for parallel societies
CryptoParty | cryptoparty.in | Learn encryption from each other
Dark Prague | dark.events | Grew out of the Institute of Cryptoanarchy
Institute of Free Technology | free.technology | Start-up studio defending digital liberties`);
V(4, 'Free cities', 'open', ['Start a country, bring a tent', 'Can you leave without going anywhere?', 'What a private city still can’t buy', 'Exit, voice, or a boat'], `
Liberland | liberland.org | Self-declared republic on the Danube
Free Cities Foundation | free-cities.org | Supports self-governing territories
Próspera | prospera.co | Semi-autonomous city project in Honduras
Montelibero | montelibero.org | Libertarian community in Montenegro
The Seasteading Institute | seasteading.org | Works for floating communities | water
Free State Project | www.fsp.org | Moves people who love liberty to one state
Network School | ns.com | A campus for a start-up society
Charter Cities Institute | chartercitiesinstitute.org | Studies new cities with new rules
Užupis | uzhupisembassy.eu | An artists' republic in Vilnius
Christiania | www.christiania.org | A free town in Copenhagen since 1971`);
V(4, 'Anarchists and autonomists', 'trees', ['When is a rule worth keeping?', 'An anarcho-capitalist and an autonomist split a bill', 'A squat that lasted six years', 'What institutions do well, honestly', 'Can we agree on anything at all?'], `
CrimethInc. | crimethinc.com | Decentralised anarchist network
The Anarchist Library | theanarchistlibrary.org | Archive of anarchist texts
Center for a Stateless Society | c4ss.org | Left-libertarian market anarchism
Calafou | calafou.org | Post-capitalist colony in an old Catalan factory
Anarchistická federace | www.afed.cz | The Czech anarchist federation
Anarchistický festival knihy | anarchistbookfair.cz | The Prague anarchist bookfair
Trhlina | trhlina.org | A self-run community centre in Prague
Rozbrat | www.rozbrat.org | A squat in Poznań since the nineties
Metelkova | www.metelkovamesto.org | An autonomous centre in Ljubljana
libcom.org | libcom.org | A library of workers' struggles
Freedom Press | freedompress.org.uk | Anarchist publisher in London since 1886
sub.media | sub.media | Anarchist films
Institute for Social Ecology | social-ecology.org | Popular education for a free, ecological society
squat.net | squat.net | News from squatted places
Hackmeeting | hackmeeting.org | Italian hackers, meeting in squats`);
V(4, 'Libertarians', 'road', ['What would make you change your mind?', 'The smallest state that still works', 'Markets for things we never sold before'], `
Students For Liberty | studentsforliberty.org | Network of pro-liberty students
Mises.cz | mises.cz | Czech home of Austrian economics
Liberální institut | libinst.cz | Czech classical liberal institute
INESS | iness.sk | Slovak institute for economic freedom
Atlas Network | www.atlasnetwork.org | Connects freedom think tanks
FEE | fee.org | Free-market education
Svobodný přístav | pristav.urza.cz | Czech home port for anarcho-capitalists, where anyone may anchor in peace`);
V(4, 'Lunarpunks', 'trees', ['Reading the lunarpunk manifesto in the dark', 'Solarpunk by day, lunarpunk by night', 'An anonymous DAO: who is in it?', 'Building the counter-economy'], `
LunarDAO | lunardao.net | A lunarpunk DAO that funds privacy tools
DarkFi | dark.fi | An anonymous network, chat and tools for communities`);

// ---- 5 Security and privacy
V(5, 'Anonymity networks', 'quiet', ['Three hops and a cup of tea', 'Hiding in a crowd, explained by a crowd', 'Run a relay from the spare room', 'Who else gets watched when you are?', 'Measuring censorship from your kitchen'], `
Tor Project | torproject.org | Anonymity online
Nym | nym.com | Mixnet and decentralised VPN
I2P | i2p.net | The Invisible Internet Project
Tails | tails.net | Private system on a USB stick
Whonix | whonix.org | Operating system routed through Tor
Mullvad | mullvad.net | VPN that needs no account details
OONI | ooni.org | Measures internet censorship
HOPR | hoprnet.org | A private messaging layer for the internet
Katzenpost | katzenpost.network | A mix network that hides who talks to whom
Emerald Onion | emeraldonion.org | A non-profit running Tor relays
Nos oignons | nos-oignons.net | Community-funded Tor exits in France
Applied Privacy | applied-privacy.net | Privacy services from Austria
Unredacted | unredacted.org | Helps people get around censorship
IVPN | www.ivpn.net | A VPN that wants to know nothing`);
V(5, 'Devices you can trust', 'power', ['Set up a phone that doesn’t report home', 'Your threat model in ten minutes', 'What boots before your computer does?', 'Ten more years for an old phone'], `
GrapheneOS | grapheneos.org | Private, secure mobile system
Qubes OS | qubes-os.org | Reasonably secure operating system
coreboot | coreboot.org | Open firmware
Nura | nura.eco | Linux for phones, formerly postmarketOS
F-Droid | f-droid.org | Free and open Android apps
CalyxOS | calyxos.org | A private Android
Guardian Project | guardianproject.info | Apps for people who are watched
/e/ | e.foundation | Phones without Google
LineageOS | lineageos.org | Keeps old phones alive
UBports | www.ubports.com | Ubuntu Touch, kept alive by its community
Mobian | mobian.org | Debian for phones
IzzyOnDroid | izzyondroid.org | A trusted source of Android apps
Libreboot | libreboot.org | Free firmware for old laptops
Betrusted | betrusted.io | A small device you can inspect yourself
Tillitis | www.tillitis.se | An open security key from Sweden
Nitrokey | www.nitrokey.com | Open security keys`);
V(5, 'Everyday encryption', 'open', ['Encrypt a letter by hand', 'Passwords: a confession circle', 'Spot the phishing mail', 'Keys, and who holds them when you die'], `
WireGuard | wireguard.com | Simple, modern VPN tunnel
Let’s Encrypt | letsencrypt.org | Free certificates for every website
KeePassXC | keepassxc.org | Offline password manager
VeraCrypt | veracrypt.io | Disk encryption
CryptPad | cryptpad.org | End-to-end encrypted documents
Reproducible Builds | reproducible-builds.org | Proving software matches its source
Proton Foundation | proton.me/foundation | Non-profit behind Proton
Cryptomator | cryptomator.org | Encrypts your files before the cloud sees them
Ente | ente.com | Encrypted photos and codes
Tuta | tuta.com | Encrypted email and calendar
Rosenpass | rosenpass.eu | Keeps VPNs safe from future computers
uBlock Origin | github.com/gorhill/uBlock | An ad and tracker blocker
OSTIF | ostif.org | Security audits for open source
Fileverse | fileverse.io | Encrypted documents, written together
Brave | brave.com | A browser that blocks ads and trackers
Ludlow Institute | www.ludlowinstitute.org | Teaches people to protect their privacy
NeverLocal | neverlocal.com | Explored the frontier of quantum cryptography`);
V(5, 'Web3 privacy', 'road', ['Is a public ledger compatible with a private life?', 'Prove it without showing it', 'Privacy as a team sport', 'Donating without leaving a trace'], `
Web3Privacy Now | web3privacy.info | Community defending privacy in web3
Privacy Stewards of Ethereum | pse.dev | Privacy research for Ethereum
Aztec | aztec.network | Private apps on Ethereum
Privacy Guides | privacyguides.org | Non-profit guides to staying private
RAILGUN | railgun.org | Private transactions on public chains
0xbow | 0xbow.io | Privacy pools for Ethereum
Noir | noir-lang.org | A language for private apps
ZK Hack | zkhack.dev | Learn zero knowledge by breaking it
ZKProof | zkproof.org | Open standards for zero knowledge | quiet
Anoma | anoma.net | An operating system for many chains
rotki | rotki.com | Track your crypto without telling anyone
Armada | armada.wtf | Crowdfunded privacy for stablecoins
Fairblock | www.fairblock.network | Confidential transactions for blockchains
FAT Solutions | fatsolutions.xyz | Zero-knowledge tools people can actually use
Fhenix | www.fhenix.io | Lets Ethereum compute on encrypted data
Fluidkey | www.fluidkey.com | Private payments through stealth addresses
INTMAX | intmax.io | A private payments layer on Ethereum
IPTF | iptf.ethereum.org | Confidential systems for institutions on Ethereum
Palliora | palliora.org | Finance and AI on data nobody else can see
Privacy Pools | privacypools.com | Private payments on public chains
Shutter Network | shutter.network | Threshold encryption against front-running
Taceo | taceo.io | Adds privacy to blockchains already in use
Teleport Computer | router.teleport.computer | Cryptography turned into working systems
Warptoad | warptoad.org | One crowd to hide in, across many chains`);
V(5, 'Digital rights', 'road', ['How a bad law gets stopped', 'What would you tell a minister in two minutes?', 'Reading your own data, all 400 pages', 'Sue them, politely', 'Cameras on our street'], `
Electronic Frontier Foundation | eff.org | Defends rights in the digital world
European Digital Rights | edri.org | Network of digital rights groups
Access Now | accessnow.org | Digital rights for people at risk
noyb | noyb.eu | Enforces European privacy rights
Iuridicum Remedium | iure.org | Czech human and digital rights group
epicenter.works | epicenter.works | Austrian digital rights group
La Quadrature du Net | laquadrature.net | Defends freedoms online in France
Digitalcourage | digitalcourage.de | German privacy campaigners since 1987
Panoptykon | panoptykon.org | Polish surveillance watchdog
Open Rights Group | openrightsgroup.org | British digital rights group
Privacy International | privacyinternational.org | Fights surveillance worldwide
Bits of Freedom | www.bitsoffreedom.nl | Digital rights in the Netherlands
Homo Digitalis | homodigitalis.gr | Digital rights in Greece
SHARE Foundation | sharefoundation.info | Digital rights in Serbia
ApTI | apti.ro | Digital rights in Romania
Danes je nov dan | danesjenovdan.si | Democracy and technology in Slovenia
Digitale Gesellschaft | digitalegesellschaft.de | Digital rights in Germany
DFRI | www.dfri.se | Digital freedoms in Sweden
Hermes Center | hermescenter.org | Digital rights in Italy
HCLU | hclu.hu | Civil liberties in Hungary
GFF | freiheitsrechte.org | Goes to court for basic rights
Statewatch | statewatch.org | Watches police and border powers
Fight for the Future | www.fightforthefuture.org | Loud campaigns for a free internet
Fight Chat Control | fightchatcontrol.eu | Against scanning private messages
Reclaim Your Face | reclaimyourface.eu | Against face recognition in public
AlgorithmWatch | algorithmwatch.org | Watches the machines that decide
Internet Freedom Foundation | internetfreedom.in | Digital rights in India
Derechos Digitales | www.derechosdigitales.org | Digital rights in Latin America
R3D | r3d.mx | Digital rights in Mexico
SMEX | smex.org | Digital rights in West Asia and North Africa
7amleh | 7amleh.org | Palestinian digital rights
Coin Center | coincenter.org | Defends open blockchains in public policy
European Ethereum Institute | ethereum.institute | Works for fair crypto rules in Europe
Infinite Garden | | Where digital rights meet decentralised tech
Plexos Institute | www.plexosinstitute.org | Public digital infrastructure for Latin America`);
V(5, 'Protecting people at risk', 'quiet', ['Freedom tech under a dictatorship', 'Someone took your phone at the border', 'Finding spyware', 'Resting, when the work never stops'], `
Human Rights Foundation | hrf.org | Stands with people under tyranny
Front Line Defenders | frontlinedefenders.org | Protects human rights defenders
Digital Defenders Partnership | digitaldefenders.org | Emergency help for activists
The Citizen Lab | citizenlab.ca | Researches spyware and digital threats
Tactical Tech | tacticaltech.org | Helps people think about technology
eQualitie | equalitie.org | Technology for communities under pressure
Horizontal | wearehorizontal.org | Tools for people documenting abuse
Calyx Institute | calyxinstitute.org | Privacy tools and internet for everyone
CiviCERT | www.civicert.org | Security help desks for civil society
Qurium | www.qurium.org | Safe hosting for threatened media
HURIDOCS | huridocs.org | Helps human rights groups keep evidence
The Engine Room | www.theengineroom.org | Helps activists use technology well
Chayn | www.chayn.co | Open resources for survivors of abuse
Digital Defense Fund | digitaldefensefund.org | Security help for reproductive rights groups
Sentinel Alliance | www.sentinelalliance.org | Spyware victims and experts fighting spyware`);

// ---- 6 Coordination without hierarchy
V(6, 'DAOs', 'road', ['A treasury with no treasurer', 'What went wrong in ours', 'Voting is the easy part', 'Exit over voice?'], `
Aragon | aragon.org | Tools for on-chain organisations
DAOhaus | daohaus.club | Community tools for DAOs
Colony | colony.io | Shared finance tools for teams
Nouns | nouns.wtf | One Noun every day, spent together
DAOstar | daostar.org | Standards and research for DAOs
Snapshot | snapshot.org | Off-chain voting
Metagov | metagov.org | Laboratory for digital governance
RaidGuild | www.raidguild.org | A guild of web3 builders
Developer DAO | www.developerdao.com | Developers learning together
Hats Protocol | www.hatsprotocol.xyz | Roles a community can give and take back
BlockchainGov | blockchaingov.eu | Research into how blockchains are really governed
SeeDAO | seedao.xyz | Chinese-speaking community learning and building together
Jito | www.jito.network | Network infrastructure for Solana, run by a DAO
Factory Labs | | Studies incentives and how people coordinate
Ethereum Governance AI | x.com/EthereumGovAI | Tries out AI in decentralised governance`);
V(6, 'Deciding together', 'open', ['Decide something together before the soup is ready', 'Consent is not agreement', 'Where do we disagree less than we think?', 'A town that writes its own budget', 'Who does the dishes in a do-ocracy?'], `
Loomio | loomio.com | Decisions without endless meetings
Decidim | decidim.org | Participatory democracy platform from Barcelona
Polis | pol.is | Finds common ground in big groups
Sociocracy For All | sociocracyforall.org | Shared governance by consent
RadicalxChange | radicalxchange.org | Advances participatory governance
Democracy Earth | democracy.earth | Governance for borderless democracies
Hylo | hylo.com | Coordination for purpose-driven groups
P2P Foundation | p2pfoundation.net | Studies commons and peer production
Commons Network | commonsnetwork.org | Dutch think tank for the commons
Institut H21 | www.ih21.org | Czech institute for better voting
Sortition Foundation | www.sortitionfoundation.org | Citizens chosen by lottery
DemocracyNext | www.demnext.org | New institutions for citizens' assemblies
CONSUL Democracy | consuldemocracy.org | Open participation software for cities
Citizen OS | citizenos.com | Group decisions online
Collective Intelligence Project | www.cip.org | Decisions about technology, made together
Murmurations | murmurations.network | Helps communities find each other
Newspeak House | newspeak.house | London college and home for political technologists
CommunityRule | communityrule.info | Write down how your group decides, on one page
OpenCivics | opencivics.co | Network of people working on civic infrastructure
Communecter | communecter.org | Free social network for a town and its commons
Network Nations | networknations.network | Self-governing communities that need no territory
Vocdoni | vocdoni.io | Open-source online voting anyone can verify`);
V(6, 'Pop-up villages', 'road', ['What happens in week three', 'A town for one month', 'Who cooks in a network state?', 'Coming back to ordinary life'], `
Edge City | edgecity.live | Frontier tech community in pop-up villages
Zuzalu City | zuzalu.city | Tools for pop-up city communities
Cabin | cabin.city | Network city of neighbourhoods | trees
Commons Hub Brussels | commonshub.brussels | Shared space for communities
Edge Esmeralda | www.edgeesmeralda.com | A month-long village in California
Zuitzerland | www.zuitzerland.ch | A pop-up village in the Swiss Alps
Invisible Garden | invisible.garden | A travelling school for Ethereum developers
Crecimiento | crecimiento.build | Pop-up city and tech community in Argentina
Commons Hub | www.commons-hub.at | A communal guesthouse in the Austrian Alps | trees
Frontier Tower | frontiertower.io | A sixteen-floor vertical village`);
V(6, 'Living together', 'trees', ['Thirty years in the same village', 'Conflict, slowly', 'How we share a kitchen, a car and a dog', 'Planting for people we won’t meet'], `
Global Ecovillage Network | ecovillage.org | Ecovillages around the world
Tamera | tamera.org | Peace research village in Portugal
Traditional Dream Factory | traditionaldreamfactory.com | Regenerative village in Portugal
Burning Man Project | burningman.org | Do-ocracy, gifting and participation | open
Zeměsouznění | www.zemesouzneni.cz | Building a Czech ecovillage
Auroville | auroville.org | An experimental town in India
Findhorn | www.findhorn.org | A spiritual community in Scotland
Sieben Linden | siebenlinden.org | An ecovillage in Germany
ZEGG | www.zegg.de | A community and seminar centre near Berlin
Kommuja | www.kommuja.de | A network of political communes in Germany
Suderbyn | suderbyn.se | An ecovillage on a Swedish island
Longo maï | www.prolongomaif.ch | Farming co-operatives since 1973
Foundation for Intentional Community | www.ic.org | A directory of ways to live together
Transition Network | transitionnetwork.org | Towns preparing for a different future
Closer | closer.earth | Tools for regenerative villages
Cloughjordan Ecovillage | thevillage.ie | Ecovillage beside an old Irish town
Dancing Rabbit | dancingrabbit.org | Ecovillage in rural Missouri
Liminal Village | liminalvillage.com | Open-source village in central Italy
Kommune Niederkaufungen | kommune-niederkaufungen.de | Some 80 people with one shared purse
Lakabe | lakabe.org | Village in the Basque mountains, brought back to life by its squatters
LILAC | lilac.coop | Straw-bale homes in Leeds with rent tied to income
Can Batlló | canbatllo.org | Factory in Barcelona taken over by its neighbours
Communa | communa.be | Turns empty buildings in Brussels into places for people
Holzmarkt 25 | holzmarkt.com | A village by the river in the middle of Berlin
Hôtel Pasteur | hotelpasteur.fr | A house in Rennes lent to whoever wants to try something
Life Itself | lifeitself.org | Shared homes and research for a wiser society
SquareOne Villages | squareonevillages.org | Tiny-home villages owned as co-ops
Mother AI | www.hellomother.co.uk | One shared place for a family’s calendar, meals and tasks`);
V(6, 'Land and bioregions', 'trees', ['Which river do you live on?', 'Who looks after a field that belongs to nobody?', 'Borders drawn by water', 'What grew here before the car park?', 'Buying land so that nobody can sell it'], `
Commonland | commonland.com | Restores whole landscapes together with those who live there
Bioregional Weaving Labs | bioregionalweavinglabs.org | Regions across Europe learning to mend their land together
Design School for Regenerating Earth | design-school-for-regenerating-earth.mn.co | Study groups organised by watershed instead of by country
Regen Network | regen.network | Public ledger for the care of land
OASA | oasa.earth | Buys land out of the market, for good
Fibershed | fibershed.org | Clothes grown, dyed and sewn in one region
Solidarische Landwirtschaft | solidarische-landwirtschaft.org | Farms in Germany paid for by the people they feed
farmOS | farmos.org | Free software for keeping track of a farm
Local Futures | localfutures.org | Has argued for local economies since the seventies
Sarvodaya | sarvodaya.org | Village self-help movement in Sri Lanka`);
V(6, 'Hosting strangers', 'road', ['How do you make a friend after thirty?', 'Best stranger you ever slept near', 'Tell me about your town', 'Trust, without stars'], `
Couchers | couchers.org | Non-profit couch surfing
Trustroots | trustroots.org | Travellers hosting each other
BeWelcome | www.bewelcome.org | Free hospitality, run by volunteers
Servas | servas.org | Hosts and travellers for peace since 1949
Warmshowers | www.warmshowers.org | Hosts for touring cyclists
Pasporta Servo | www.pasportaservo.org | Esperanto speakers hosting each other
Hitchwiki | hitchwiki.org | The hitchhikers' own guide`);
V(6, 'Watching the state', 'road', ['Read a public contract with us', 'What the town spent last year', 'Asking the state a question it must answer', 'Code for your own street'], `
Hlídač státu | www.hlidacstatu.cz | Watches Czech public contracts and spending
Oživení | oziveni.cz | Czech anti-corruption lawyers and analysts
Slovensko.Digital | slovensko.digital | Better digital services in Slovakia
K-Monitor | k-monitor.hu | Follows public money in Hungary
Code for All | codeforall.org | A network of civic tech groups
mySociety | www.mysociety.org | Tools for asking those in power
g0v | g0v.tw | Taiwan's civic hackers
Nadace OSF | osf.cz | Supports democracy in Czechia
NESEHNUTÍ | nesehnuti.cz | Independent social and ecological movement in Brno`);

// ---- 7 Parallel structures and creative practice
V(7, 'Hackerspaces', 'power', ['Learn to solder in twenty minutes', 'Fix a laptop that won’t start', 'Lock picking for beginners', 'A radio out of a biscuit tin', 'Keeping the space open: rent, keys, drama', 'It worked an hour ago'], `
brmlab | brmlab.cz | Prague hackerspace
Bordel | bordel.wtf | Hackerspace where technology meets art, run as a do-ocracy
Base48 | base48.cz | Brno hackerspace
metalab | metalab.at | Vienna hackerspace
Chaos Computer Club | ccc.de | Europe’s largest hacker association
c-base | c-base.org | Crashed space station under Berlin
Progressbar | progressbar.sk | Bratislava hackerspace and coworking
Warszawski Hackerspace | hackerspace.pl | Warsaw hackerspace
Noisebridge | noisebridge.net | San Francisco hackerspace
Sudo Room | sudoroom.org | Oakland hackerspace
Chaosdorf | chaosdorf.de | Düsseldorf hackspace
hackerspaces.org | hackerspaces.org | Directory of hackerspaces worldwide
ChaosZone | chaoszone.cz | Hackerspaces of eastern Germany and further east
realraum | realraum.at | Hackerspace in Graz
DevLoL | devlol.org | Hackerspace in Linz
H.A.C.K. | hsbp.org | Hackerspace in Budapest
Hackerspace Kraków | hackerspace-krk.pl | Hackerspace in Kraków
Hackerspace Wrocław | hswro.org | Hackerspace in Wrocław
Hackerspace Trójmiasto | hs3.pl | Hackerspace on the Polish coast
Entropia | entropia.de | The Chaos Computer Club in Karlsruhe
xHain | x-hain.de | Hack and make space in Berlin
Heart of Code | heartofcode.org | Feminist hackspace in Berlin
Hackerspace Brussels | hsbxl.be | Hackerspace in Brussels
RevSpace | revspace.nl | Hackerspace in The Hague
Technologia Incognita | techinc.nl | Hackerspace in Amsterdam
Hack42 | hack42.nl | Hackerspace in Arnhem
Level2 | level2.lu | Hackerspace in Luxembourg
Tetalab | www.tetalab.org | Hackerspace in Toulouse
Hackeriet | hackeriet.no | Hackerspace in Oslo
init Lab | initlab.org | Hackerspace in Sofia
hackerspace.gr | www.hackerspace.gr | Hackerspace in Athens
Nottinghack | nottinghack.org.uk | Hackspace in Nottingham
NYC Resistor | www.nycresistor.com | Hackerspace in Brooklyn`);
V(7, 'Hacker camps', 'open', ['How do you power a field?', 'Ten thousand metres of cable', 'Things we would never do again', 'Camp stories after midnight'], `
Electromagnetic Field | emfcamp.org | British camp for the curious
BornHack | bornhack.dk | Danish hacker camp
WHY2025 | why2025.org | Dutch hacker camp in 2025
Fri3d Camp | fri3d.be | Belgian family-friendly hacker camp
Milliways | milliways.info | Hacker camp village and kitchen
HOPE | hope.net | Hackers On Planet Earth
DWeb Camp | dwebcamp.org | A camp for the decentralised web | trees
BalCCon | balccon.org | Hacker congress in Novi Sad
HaxoGreen | www.haxogreen.lu | Summer camp in Luxembourg | trees
ToorCamp | toorcamp.org | Hacker camp in the American north-west | trees
DEF CON | defcon.org | The largest hacker conference`);
V(7, 'Making things', 'power', ['Graft an apple tree', 'Sharpen your knives here', 'Benches, because there are never enough', 'Biology on a kitchen table'], `
Fab Foundation | fabfoundation.org | Global network of fab labs
Hackteria | hackteria.org | Open source biology and art | trees
Hubs Network | hubsnetwork.org | Connects real-world shared spaces
FabLab Brno | www.fablabbrno.cz | A public digital workshop
Happylab | www.happylab.at | Makerspace in Vienna
Vulca | vulca.eu | A network of travelling makers
Distributed Design | distributeddesign.eu | Designs that travel, objects that don't
Maker Faire | makerfaire.com | Show what you made
DIYbio | diybio.org | Biology outside the institution
Open Insulin | openinsulin.org | Insulin a community can make
Waag Futurelab | waag.org | Open labs for technology and society
Fab City | fab.city | Cities that want to make what they use
Habibi.Works | habibi.works | Open workshops with refugees in northern Greece
Tzoumakers | tzoumakers.gr | Village workshop for farmers in the Greek mountains
Buinho | buinho.pt | Makerspace and residency in a village in Alentejo
Rural Hackers | ruralhackers.com | Technology, art and village life in Galicia`);
V(7, 'Art that misbehaves', 'open', ['A prank with consequences', 'Art nobody asked permission for', 'Paint it before it gets dark', 'Strange projects, show and tell'], `
Ztohoven | ztohoven.com | Czech guerrilla art group
Cross Club | crossclub.cz | Prague club built from scrap metal
Dyne.org | dyne.org | Free software foundry for artists and citizens
Furtherfield | furtherfield.org | Art, technology and social change in London
transmediale | transmediale.de | Berlin festival for digital culture
Art Meets Radical Openness | radical-openness.org | Linz festival for hacktivism and open culture
mur.at | mur.at | Net art community in Graz
monochrom | monochrom.at | Art, technology and mischief from Vienna
Ars Electronica | ars.electronica.art | Art and technology festival in Linz
MeetFactory | www.meetfactory.cz | A contemporary art centre in Prague
Petrohradská kolektiv | www.petrohradskakolektiv.com | Studios and events in Prague
Kampus Hybernská | www.kampushybernska.cz | A shared courtyard for art and ideas in Prague
DEPO2015 | www.depo2015.cz | A creative zone in an old Plzeň bus depot
Klub Mama | mi2.hr | A net culture club in Zagreb
Aksioma | aksioma.org | New media art in Ljubljana
RIAT | riat.at | Research in open source, privacy and art in Vienna
V2_ | v2.nl | Lab for unstable media in Rotterdam
Varia | varia.zone | Everyday technology, collectively, in Rotterdam
Constant | constantvzw.org | Art, media and feminism in Brussels
Institute of Network Cultures | networkcultures.org | Critical internet research in Amsterdam
Pixelache | pixelache.ac | Experimental art and activism in Helsinki
DISNOVATION.ORG | disnovation.org | Art that questions innovation
Rhizome | rhizome.org | Digital art and its preservation
Eyebeam | eyebeam.org | Supports artists who work with technology
The Yes Men | theyesmen.org | Pranks with consequences`);
V(7, 'Live code and demoscene', 'open', ['Dance to somebody typing', '64 kilobytes and a lot of coffee', 'Accordion versus laptop', 'Bring something that makes noise'], `
TOPLAP | toplap.org | Home of live coding
Algorave | algorave.com | Parties with live-coded music
SuperCollider | supercollider.github.io | Sound synthesis and algorithmic music
Revision | revision-party.net | World’s big demoscene party
TidalCycles | tidalcycles.org | Patterns, typed live
Strudel | strudel.cc | Live-code music in a browser
Hydra | hydra.ojack.xyz | Live-code visuals in a browser
Sonic Pi | sonic-pi.net | Music made by writing code
Pure Data | puredata.info | Visual programming for sound
Ardour | ardour.org | An open recording studio
Processing Foundation | processingfoundation.org | Code for artists
scene.org | scene.org | An archive of the demoscene
pouët.net | www.pouet.net | Where the demoscene talks
Assembly | assembly.party | Finnish demoscene and gaming festival
Lovebyte | lovebyte.party | A party for the very smallest programs`);
V(7, 'Festivals that build themselves', 'open', ['No spectators: what does that take?', 'Leave no trace, in practice', 'Who built this, and who takes it down?', 'When a party becomes a town'], `
Kiez Burn | www.kiezburn.org | A co-created event near Berlin
Nowhere | www.goingnowhere.org | A participant-built event in the Spanish desert
Fusion | www.fusion-festival.de | A non-commercial festival in Germany
Boom Festival | www.boomfestival.org | Psychedelic culture and ecology in Portugal | trees
Mars College | mars.college | An off-grid college in the desert
Vibecamp | vibe.camp | A festival for friendly nerds`);

// ---- 8 Open AI
V(8, 'Open AI models', 'road', ['What should we never hand over to a machine?', 'Models small enough to understand', 'What is in the data?', 'Open weights, open data, or both?'], `
EleutherAI | eleuther.ai | Non-profit, open AI research
LAION | laion.ai | Open datasets and models
Nous Research | nousresearch.com | Open AI training and research
Hugging Face | huggingface.co | Shared home for open models
Ai2 | allenai.org | Truly open AI research
Marin | marin.community | Building models in the open
Swiss AI | www.swiss-ai.org | Open models from Swiss universities
Masakhane | www.masakhane.io | African languages, by Africans`);
V(8, 'AI on your own computer', 'power', ['Running a model on a laptop in a forest', 'Who does your assistant work for?', 'How small can it get and still help?', 'Bring a machine, leave with a model'], `
ggml | ggml.ai | AI on ordinary hardware
Ollama | ollama.com | Run open models locally
LocalAI | localai.io | Your own AI on your own hardware
EXO Labs | exolabs.net | Run big models on the computers you have
Jan | www.jan.ai | An open assistant on your own computer
Open WebUI | openwebui.com | A self-hosted home for models
vLLM | vllm.ai | Runs open models fast
ComfyUI | comfy.org | Open tools for making images`);
V(8, 'Training models together', 'road', ['A thousand small computers instead of one big one', 'Learning from data nobody has to hand over', 'Who owns a model that everybody trained?'], `
Petals | petals.dev | Run large models together, torrent-style
AI Horde | aihorde.net | Volunteers sharing their computers for AI
Prime Intellect | primeintellect.ai | Training open models together
Flower | flower.ai | Training models across many devices
OpenMined | openmined.org | Learning from data without seeing it`);
V(8, 'Who AI should serve', 'quiet', ['Should we stop?', 'AI as a public good', 'Who gets hurt first?', 'What a machine can’t decide for you'], `
PauseAI | pauseai.info | Campaign to pause frontier AI
Public AI Network | publicai.network | AI as public infrastructure
DAIR Institute | dair-institute.org | AI research rooted in communities | quiet
ACS Research | acsresearch.org | Alignment of complex systems, from Prague | quiet
LessWrong | www.lesswrong.com | A community about thinking clearly | quiet
Efektivní altruismus Česko | www.efektivni-altruismus.cz | Doing good, carefully | quiet`);

// ---- 9 Outside the list
V(9, 'Open science', 'quiet', ['An experiment you can repeat tonight', 'Research without a university', 'How long do you want to live?', 'Papers nobody could publish'], `
Foresight Institute | foresight.org | Supports ambitious, long-term science
VitaDAO | vitadao.com | Community funding longevity research
ResearchHub | researchhub.com | Open science discussion and funding
Center for Open Science | www.cos.io | Makes research open and repeatable
Institute for Replication | www.i4replication.org | Repeats studies to see if they hold
Octopus | www.octopus.ac | A new way to publish research
Molecule | molecule.xyz | Community funding for science
ValleyDAO | www.valleydao.bio | Funds synthetic biology
OpenFlexure | openflexure.org | A microscope you can print
Gathering for Open Science Hardware | openhardware.science | Open tools for every lab
OpenWorm | openworm.org | A worm, simulated together
iGEM | www.igem.org | Student synthetic biology
BioCurious | biocurious.org | Community biology lab in Silicon Valley`);
})();
