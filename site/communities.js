// The wish list: communities you could invite, grouped by the vision or project they share. Nobody here has been asked or has confirmed.
// One line per community:  Name | website | what it is.   Add, move or delete lines freely; the map finds each one a spot.
// Third argument = where that kind of camp likes to be: road, trees, water, quiet, power (close to a hall) or open.
// A line can end with "| trees" (or any other word above) if that one community would rather be somewhere else.
// A line ends with "| gathers" if these are people who really meet, or "| product" if it is a company, app, library,
// protocol or website more than a crowd. Those who gather arrive first as the festival grows and products last; lines
// with neither (foundations, associations, online projects) come in between.
// It can also end with "| 2 vans", "| 1 caravan" or "| 1 truck" if they bring homes on wheels. "atego" is one particular truck, Lubošův Atego.
window.VISIONS = [];
(() => {
const V = (theme, name, likes, talk, list) => VISIONS.push({ theme, name, likes, talk, list: list.trim().split('\n').map(l => { const [n, url, about, ...more] = l.split('|').map(s => s.trim()), o = { n, url, about, own: undefined, kind: undefined, wheels: [] }; more.forEach(w => { const m = w.match(/^(\d) (van|caravan|truck|atego)s?$/); if (m) for (let i = +m[1]; i--;) o.wheels.push(m[2]); else if (w === 'gathers' || w === 'product') o.kind = w; else o.own = w; }); return o; }) });

// ---- 0 Sovereign infrastructure
V(0, 'Mesh networks', 'road', ['Who repairs the internet when nobody is paid to?', 'What if your street owned its network?', 'A phone network for one valley', 'Climbing roofs without falling off them', 'Text messages with no operator'], `
Freifunk | freifunk.net | Free community Wi-Fi networks in Germany | gathers
guifi.net | guifi.net | Community-owned network that began in rural Catalonia | gathers
NYC Mesh | nycmesh.net | Community-owned network in New York | gathers
FunkFeuer | funkfeuer.at | Free wireless networks in Austria | gathers
CZFree.Net | czfree.net | Czech community wireless network | gathers
LibreMesh | libremesh.org | Firmware framework for community meshes | product
Meshtastic | meshtastic.org | Off-grid messaging over cheap LoRa radios
Reticulum | reticulum.network | Networking stack that runs over almost any medium | product
AREDN | arednmesh.org | Emergency data network run by radio amateurs | gathers
Battle of the Mesh | battlemesh.org | Yearly meet-up that pits mesh protocols against each other | gathers
OpenWrt | openwrt.org | Free operating system for routers
MeshCore | meshcore.io | Off-grid, encrypted text messages over small radios | product
MeshCore v Česku | meshcore.cz | The Czech MeshCore community and its wiki | gathers
CZMesh | czmesh.cz | Czech Meshtastic users | trees | gathers
Fédération FDN | www.ffdn.org | Non-profit internet providers in France | gathers
Wireless Leiden | www.wirelessleiden.nl | A volunteer wireless network in a Dutch city | gathers
Sarantaporo.gr | www.sarantaporo.gr | A community network in Greek mountain villages | trees | gathers
AlterMundi | altermundi.net | Community networks from rural Argentina | trees | gathers
Zenzeleni | zenzeleni.net | A community-owned internet provider in rural South Africa | gathers
Toronto Mesh | tomesh.net | Peer-to-peer networks for neighbourhoods | gathers
Philly Community Wireless | phillycommunitywireless.org | Community-run Wi-Fi in Philadelphia | gathers
Seattle Community Network | seattlecommunitynetwork.org | A community-run mobile network | gathers
dn42 | dn42.dev | A practice internet run by hobbyists | quiet
FIPS | fips.network | An encrypted mesh that runs over any connection
TollGate | tollgate.me | Neighbours selling each other Wi-Fi for tiny bitcoin payments
Český radioklub | www.crk.cz | Czech amateur radio operators | trees | gathers
The Things Network | thethingsnetwork.org | Open network for small sensors, shared by the people who put up its antennas
Blackbox | blackbox.host | Offline kit with local AI, mesh radio and payments | product
Freifunk München | ffmuc.net | Open Wi-Fi and other services run by a Munich association | gathers
Freifunk Franken | www.freifunk-franken.de | Free Wi-Fi built by people in Franconia | gathers
Freifunk Berlin | berlin.freifunk.net | Free Wi-Fi run by neighbours in Berlin | gathers
Freifunk Hamburg | hamburg.freifunk.net | Free wireless network in Hamburg | gathers
Freifunk Aachen | freifunk-aachen.de | Free Wi-Fi around Aachen | gathers
eXO | exo.cat | An association spreading the open network in Catalonia | gathers
DARC | www.darc.de | The German radio amateurs' club | gathers
Detroit Community Technology Project | detroitcommunitytech.org | Neighbours in Detroit who build their own internet | gathers
Freifunk Leipzig | freifunk-leipzig.de | Free Wi-Fi built by neighbours in Leipzig | gathers
Freifunk Stuttgart | freifunk-stuttgart.de | Free wireless network in Stuttgart | gathers
Freifunk Ruhr | freifunk.ruhr | Free wireless network across the Ruhr | gathers
Freifunk Nordhessen | freifunk-nordhessen.de | Free Wi-Fi around Kassel | gathers
Freifunk Dresden | freifunk-dresden.de | A local, non-commercial network in Dresden | gathers
Hamnet | www.hamnet.eu | The radio amateurs' own high-speed network
ARRL | www.arrl.org | The association of radio amateurs in the United States | gathers
Radio Society of Great Britain | rsgb.org | The British radio amateurs' society | gathers`);
V(0, 'Names and routing', 'quiet', ['Who gave the internet its phone book?', 'A name nobody can take from you', 'Routing around a border', 'Peers without addresses'], `
Handshake | handshake.org | Decentralised naming and certificate authority | product
GNUnet | gnunet.org | GNU’s framework for secure peer-to-peer networking
OpenNIC | opennic.org | Hobbyists running an alternative DNS
Yggdrasil | yggdrasil-network.github.io | End-to-end encrypted IPv6 network | product
libp2p | libp2p.io | Modular peer-to-peer network stack | product
iroh | iroh.computer | Peer-to-peer connections for any app | product
Namecoin | www.namecoin.org | Names without a registrar, since 2011 | product`);
V(0, 'Storage without owners', 'road', ['What should outlive the server it sits on?', 'Paying strangers to remember', 'Find it by what it is, not where it is', 'Can a web page have no home?', 'What we would delete if we could'], `
Protocol Labs | pl.xyz | Network behind IPFS, Filecoin and libp2p | product
IPFS | ipfs.tech | Finding files by their content, not their location | product
Filecoin | fil.org | Decentralised storage market | product
Arweave | arweave.org | Network for storing data permanently | product
Swarm | ethswarm.org | Decentralised storage and communication | product
Holochain | holochain.org | Framework for peer-to-peer apps | product
Pear | pears.com | Peer-to-peer app runtime | product
Veilid | veilid.com | Private peer-to-peer app framework | product
Freenet | freenet.org | Platform for apps no company controls | product
WebTorrent | webtorrent.io | Streaming torrents in the browser | product
Syncthing | syncthing.net | Keeps files in sync between your own devices | product
DWeb | getdweb.net | Gatherings for people building a decentralised web | trees | gathers
Hyphanet | www.hyphanet.org | The original Freenet, still running | product
Peergos | peergos.org | Encrypted, peer-to-peer files and social space | product
Freedom Browser | freedom.baby | Open-source browser that runs its own Swarm and IPFS nodes`);
V(0, 'Local-first software', 'trees', ['Software that works in a forest', 'Two people edited the same line. Now what?', 'Your notes should outlive the company', 'Syncing over a walk and a handshake'], `
Ink & Switch | inkandswitch.com | Independent lab for tools for thought
Automerge | automerge.org | Library for collaborative local-first apps | product
Willow | willowprotocol.org | Peer-to-peer protocols for syncable data | product
Earthstar | earthstar-project.org | Storage for private, offline-first apps | product
p2panda | p2panda.org | Building blocks for peer-to-peer apps | product
Anytype | anytype.io | Notes and databases that stay on your device | product
Local-First Software | lofi.so | Meetups and a community for local-first builders | gathers
Yjs | yjs.dev | Shared editing for any app | product
Spritely Institute | spritely.institute | Decentralised, consent-based networked software | quiet
Logseq | logseq.com | Open notes that live on your own device | product
Joplin | joplinapp.org | Open note-taking with end-to-end encryption | product
LocalSend | localsend.org | Send files to devices near you | product
Solar Protocol | solarprotocol.net | A web network that follows the sun
Urbit | urbit.org | A personal server and network, rebuilt from scratch | road | product
Local-First Conf | www.localfirstconf.com | A yearly conference in Berlin | gathers`);
V(0, 'Self-hosting', 'power', ['Host your village’s email and stay sane', 'Backups: a support group', 'Whose computer is the cloud?', 'What runs in your cupboard?'], `
YunoHost | yunohost.org | Makes running your own server manageable
Nextcloud | nextcloud.com | Self-hosted files and collaboration | product
Framasoft | framasoft.org | French association for free, ethical services | gathers
Dappnode | dappnode.com | Run your own blockchain node at home | product
servus.at | servus.at | Net culture and hosting collective in Linz | gathers
Open Home Foundation | openhomefoundation.org | Private, local smart homes
FreedomBox | freedombox.org | A private server for people who are not experts | product
Immich | immich.app | Your photos on your own server | product
Pi-hole | pi-hole.net | Blocks ads for a whole home network | product
Start9 | start9.com | Personal servers anyone can run | product
Turris | www.turris.com | Open routers made in Czechia | product
Zulip | zulip.com | Open, organised team chat | product
Uncloud Open Research | | Thinkers and hackers rebuilding the web on a decentralised backbone
vpsFree.cz | vpsfree.cz | A Czech association that runs servers for its members | gathers
Small Technology Foundation | small-tech.org | Two people building a web where everyone has their own place`);
V(0, 'Off-grid and low-tech', 'trees', ['How small can a power grid be?', 'A website that sleeps when it is cloudy', 'Tools that make us capable, tools that make us tenants', 'Computing with what is already there', 'What is enough?'], `
Libre Solar | libre.solar | Open building blocks for DC energy | product
Low-tech Magazine | solar.lowtechmagazine.com | Solar-powered magazine about simpler technology | product
Permacomputing | permacomputing.net | Computing with care for materials and energy
Hundred Rabbits | 100r.co | Software studio aboard a sailboat | water
Open Source Ecology | opensourceecology.org | Open blueprints for the machines a village needs
Appropedia | appropedia.org | Wiki for sustainability and appropriate technology | product
Wind Empowerment | windempowerment.org | Small wind turbines, built locally
L'Atelier Paysan | www.latelierpaysan.org | Farmers who build their own tools | gathers
Farm Hack | farmhack.org | Open tools for resilient farming | gathers
OpenEnergyMonitor | openenergymonitor.org | Open tools for measuring energy | power | product
REScoop.eu | www.rescoop.eu | A federation of citizen energy co-ops
Som Energia | www.somenergia.coop | A renewable energy co-op in Spain
Permakultura (CS) | www.permakulturacs.cz | The Czech permaculture association | gathers
Nea Guinea | neaguinea.org | Teaches small wind turbines, solar and self-reliance from Greece | gathers`);
V(0, 'Open hardware', 'power', ['Printing the missing part', 'A laptop you can take apart', 'Who is allowed to fix this?', 'Launch your own satellite, slowly', 'Plastic in, chair out'], `
RepRap | reprap.org | The 3D printer that prints its own parts
Prusa Research | prusa3d.com | 3D printers from Prague | product
MNT Research | mntre.com | Open hardware laptops | product
PINE64 | pine64.org | Community-driven open devices | product
Fairphone | fairphone.com | Phones built to be repaired | product
Precious Plastic | preciousplastic.com | Open machines for recycling plastic
Libre Space Foundation | libre.space | Open source in space
WikiHouse | wikihouse.cc | Digitally made building system anyone can use | product
OpenStructures | openstructures.net | Modular design on a shared grid | product
Open Source Hardware Association | oshwa.org | Looks after what "open hardware" means
Bitaxe | www.bitaxe.org | An open-source bitcoin miner for the desk | product
Tropic Square | www.tropicsquare.com | An open, auditable security chip from Prague | product
VORON Design | www.vorondesign.com | A community designing its own 3D printers
KiCad | www.kicad.org | Open software for designing circuit boards | product
FreeCAD | www.freecad.org | Open 3D modelling for real objects | product
e-NABLE | enablingthefuture.org | Volunteers 3D printing free hands and arms
Sensor.Community | sensor.community | Air sensors built and hosted by citizens
Safecast | safecast.org | Open radiation and environment data
RoboDoupě | robodoupe.cz | A Czech robotics community | gathers
apertus° | apertus.org | Open cinema camera made by the people who film with it
My Human Kit | myhumankit.org | Disabled people and makers build their own aids together | gathers
Open Source Medical Supplies | opensourcemedicalsupplies.org | Checked designs for medical things you can make locally`);
V(0, 'Free software', 'road', ['How do you fork a friendship?', 'Who maintains the thing everyone needs?', 'First patch, held by many hands', 'Thirty years of mailing lists', 'Leaving Big Tech one app at a time'], `
Debian | debian.org | Volunteer-made operating system | gathers
Free Software Foundation Europe | fsfe.org | People and policy for software freedom
GNU | gnu.org | The free operating system project, since 1983
NixOS | nixos.org | Reproducible builds and systems
KDE | kde.org | Community making free desktop software | gathers
GNOME | gnome.org | Free, independent desktop | gathers
Codeberg | codeberg.org | Community-led home for code
Radicle | radicle.dev | Peer-to-peer code collaboration | product
OpenAlt | openalt.org | Czech community and conference for open tech | gathers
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
LinuxDays | www.linuxdays.cz | A free Linux conference in Prague | gathers
InstallFest | www.installfest.cz | A Czech open-source weekend | gathers
Pyvec | pyvec.org | Supports the Czech Python community | gathers
FOSDEM | fosdem.org | Europe's big free software weekend | gathers
Ubuntu CZ/SK | www.ubuntu.cz | Czech and Slovak Ubuntu users helping each other | gathers
Ubuntu-fr | www.ubuntu-fr.org | French-speaking community of Ubuntu users | gathers
April | april.org | French association that has defended free software since 1996 | gathers
FOSS United | fossunited.org | Builds free software communities in India | gathers
FOSSASIA | fossasia.org | Asia's open technology community | gathers
FLISoL | flisol.info | A Latin American day for installing free software | gathers
FrOSCon | froscon.org | A free and open-source conference near Bonn | gathers
Capitole du Libre | capitoledulibre.org | A free software weekend in Toulouse | gathers
OpenFest | www.openfest.org | Bulgaria's free technology conference | gathers
COSCUP | coscup.org | Taiwan's open-source community conference | gathers
PyCon CZ | cz.pycon.org | The Czech Python conference | gathers
PyLadies | www.pyladies.com | Women who code in Python, in local groups | gathers
Django Girls | djangogirls.org | One-day programming workshops for women | gathers
DebConf | debconf.org | The yearly Debian conference | gathers
Akademy | akademy.kde.org | The yearly KDE summit | gathers
SFSCON | www.sfscon.it | A free software conference in South Tyrol | gathers
LibrePlanet | libreplanet.org | A conference of the free software movement | gathers
NixCon | nixcon.org | The NixOS community's yearly conference | gathers
UbuCon | www.ubucon.org | Community-run Ubuntu conferences | gathers
GUADEC | guadec.org | The GNOME community's conference | gathers
foss-north | foss-north.se | A free and open-source conference in Sweden | gathers
State of the Map | stateofthemap.org | Where OpenStreetMap mappers meet | gathers
FOSS4G | foss4g.org | Free software for maps, and the people who build it | gathers
PGConf.EU | pgconf.eu | The European PostgreSQL conference | gathers
EuroPython | europython.eu | Europe's community Python conference | gathers
PyCon SK | pycon.sk | The Slovak Python conference | gathers
OpenRheinRuhr | openrheinruhr.de | A free software weekend in the Ruhr | gathers
FSF Latin America | fsfla.org | Software freedom in Latin America
Software Livre | softwarelivre.org | Brazil's free software community
SOIT | soit.sk | Slovak society for open information technology | gathers`);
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
Linux From Scratch | www.linuxfromscratch.org | A book that shows how to build your own Linux | product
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
OpenUK | openuk.uk | Speaks up for open technology in Britain
SCaLE | www.socallinuxexpo.org | A community-run Linux expo in southern California | gathers
Linux Day | www.linuxday.it | Italy's day for Linux, held in many towns | gathers
Chemnitzer Linux-Tage | chemnitzer.linux-tage.de | A Linux weekend in Chemnitz | gathers
Linux Plumbers Conference | lpc.events | Where the people who build Linux's internals meet | gathers
LinuxFest Northwest | www.lfnw.org | A community Linux festival in Washington State | gathers
Texas Linux Fest | texaslinuxfest.org | Open-source people meeting in Texas | gathers
SouthEast LinuxFest | southeastlinuxfest.org | A Linux gathering in the American South | gathers
Tux-Tage | www.tux-tage.de | A meeting for Linux users in Germany | gathers
Linuxwochen Austria | linuxtage.at | Linux days in Austrian towns | gathers
Kieler Linuxtage | www.kielux.de | Open source and Linux days in Kiel | gathers
LUGOS | lugos.si | The Slovenian Linux users' society | gathers
LUGOD | www.lugod.org | Linux users of Davis, California | gathers
POuL | poul.org | Student Linux users of the Milan Polytechnic | gathers
Linux App Summit | linuxappsummit.org | Brings app makers from the Linux world together | gathers
All Systems Go! | all-systems-go.io | A conference about the foundations of Linux | gathers
EuroBSDCon | www.eurobsdcon.org | The European conference for BSD systems | gathers
DevConf.CZ | www.devconf.info | A free, open-source community conference in Brno | gathers`);
V(0, 'Community servers', 'quiet', ['Who do you trust with your email?', 'Twenty years of keeping a server alive', 'What we do when the police write to us', 'Feminist servers: tea, cables, care', 'Small, slow and still online'], `
NoLog.cz | nolog.cz | Czech collective running private services | gathers
Riseup | riseup.net | Email and tools for activists, since 1999
Disroot | disroot.org | Free, private and federated services
Systemli | www.systemli.org | A tech collective for activists in Germany | gathers
CHATONS | www.chatons.org | French collectives hosting ethical services | gathers
Deuxfleurs | deuxfleurs.fr | A friendly internet on low-power machines | gathers
Co-op Cloud | coopcloud.tech | Hosting tools made by tech co-ops
Systerserver | systerserver.net | A feminist server | gathers
Anarchaserver | anarchaserver.org | Feminist infrastructure | gathers
LEAP | leap.se | Encryption tools for service providers
immerda | www.immerda.ch | A Swiss tech collective running services for activists | gathers
May First Movement Technology | mayfirst.coop | A member co-op that hosts for social movements | gathers
Koumbit | www.koumbit.org | Free-software hosting from Montreal since 2004 | gathers
TeDomum | www.tedomum.net | A French association hosting services for its members | gathers
Picasoft | picasoft.net | Student-run ethical services in Compiègne | gathers
Aquilenet | www.aquilenet.fr | A non-profit internet provider in south-west France | gathers
tilde.town | tilde.town | A shared computer where people make things together
SDF | sdf.org | A public access Unix system with a long memory
Ctrl-C.club | ctrl-c.club | A small shared server for friends of the terminal
so36.net | so36.net | A few tinkerers from Kreuzberg hosting for others | gathers
PUSCII | puscii.nl | A volunteer internet collective in Utrecht | gathers
sindominio.net | sindominio.net | A self-run server from the Spanish social movements
LURK | lurk.org | Hosts discussions about net culture and politics
tildeverse | tildeverse.org | A loose association of small shared computers`);
V(0, 'Repair', 'power', ['Bring something broken', 'The right to open your own things', 'A toaster, an hour, three strangers', 'What is really worth fixing?'], `
Restart Project | therestartproject.org | Repair parties, and the right to repair | gathers
iFixit | www.ifixit.com | Repair manuals written by everyone | product
Opravárna | www.opravarna.cz | A Czech network of repairers | gathers
Fixit Clinic | fixitclinic.org | Bring a broken thing, take it apart with somebody who has done it before | gathers
Repair Café | www.repaircafe.org | Neighbours who meet to fix broken things together | gathers
Men's Sheds | menssheds.org.uk | Community workshops where men make things and talk | gathers
Restarters | restarters.net | People who help others repair at community events | gathers`);

// ---- 1 Sovereign economics
V(1, 'Bitcoin in daily life', 'road', ['Money your grandmother could use without asking anyone', 'Pay for soup without a bank', 'Has anyone here actually lived without a bank?', 'A township that runs on bitcoin', 'Lost keys, true stories'], `
BTCPay Server | btcpayserver.org | Self-hosted bitcoin payments | product
Trezor | trezor.io | Hardware wallets from Prague | product
Braiins | braiins.com | Bitcoin mining software from Prague | product
Vexl | vexl.it | Trade bitcoin with people you know | product
Jednadvacet | jednadvacet.org | Czech bitcoin meet-ups | gathers
BTC Prague | btcprague.com | Large yearly bitcoin event | gathers
Bitcoin Ekasi | bitcoinekasi.com | Bitcoin economy in a South African township | gathers
My First Bitcoin | myfirstbitcoin.org | Free, open bitcoin education
LNbits | lnbits.com | Open Lightning wallet and accounts system | product
Geyser | geyser.fund | Crowdfunding in bitcoin | product
Bitcoin Beach | www.bitcoinbeach.com | A bitcoin economy in a Salvadoran surf town | gathers
Bitcoin Jungle | www.bitcoinjungle.app | A bitcoin economy in Costa Rica | trees | gathers
BTC Map | btcmap.org | A map of places that take bitcoin | product
Bitcoin Dada | btcdada.com | Bitcoin education for African women | gathers
Einundzwanzig | einundzwanzig.space | The German-speaking bitcoin community | gathers
ChainCamp | www.chaincamp.cz | A community bitcoin conference in Czechia | gathers
AmityAge | www.amityage.com | Bitcoin education centres
Plan ₿ Academy | planb.academy | Open bitcoin courses | product
Adopting Bitcoin | adoptingbitcoin.org | A conference about using it for real | gathers
Peach | peachbitcoin.com | Buy and sell bitcoin person to person | product
Satoshi Spritz | satoshispritz.it | Bitcoin meet-ups over a drink, in Italy and abroad | gathers
Bitcoin Park | bitcoinpark.com | A shared campus for bitcoin people in Nashville | gathers
Africa Bitcoin Conference | afrobitcoin.org | A yearly gathering of African bitcoiners | gathers
TABConf | tabconf.com | A technical bitcoin conference in Atlanta | gathers
Dvadsaťjeden | dvadsatjeden.org | The Slovak bitcoin community | gathers
Bitcoin FilmFest | bitcoinfilmfest.com | A film festival for bitcoin cinema | gathers
Baltic Honeybadger | baltichoneybadger.com | A bitcoin-only conference in Riga | gathers
BTCHel | btchel.com | The Nordic bitcoin conference | gathers
Federation of Bitcoin Circular Economies | fbce.io | Links places where bitcoin is everyday money
Bitcoin Smiles | bitcoinsmiles.org | Free dental care in rural El Salvador, paid for in bitcoin`);
V(1, 'Building bitcoin', 'quiet', ['Reviewing code nobody can roll back', 'Ecash among neighbours', 'Who pays the people who keep it running?', 'Trading with nobody in the middle'], `
Brink | brink.dev | Bitcoin research and development centre
OpenSats | opensats.org | Charity funding open bitcoin work
Bitcoin Design | bitcoin.design | Open design for bitcoin products
Satoshi Nakamoto Institute | nakamotoinstitute.org | Preserves bitcoin’s founding texts | product
Fedimint | fedimint.org | Community custody for bitcoin | product
Cashu | cashu.space | Ecash for bitcoin | product
Bisq | bisq.network | Decentralised bitcoin exchange | product
Bitcoin Core | bitcoincore.org | The reference bitcoin software
Bitcoin Optech | bitcoinops.org | Explains bitcoin technology to builders
Btrust | www.btrust.tech | Supports open-source developers in the Global South
Vinteum | www.vinteum.org | Funds bitcoin developers in Brazil
Stratum V2 | stratumprotocol.org | An open mining protocol | product
256 Foundation | 256foundation.org | Open-source mining
SeedSigner | seedsigner.com | Build your own bitcoin signing device | product
RoboSats | learn.robosats.org | Private person-to-person bitcoin exchange over Tor | product
Mostro | mostro.network | Person-to-person bitcoin exchange over Lightning and Nostr | product
Payjoin | payjoin.org | Bitcoin payments that say less about you | product
Alby | getalby.com | Open lightning wallets and tools | product
Ideal | ideal.group | Advanced cryptography for a more private bitcoin | product
BitDevs | bitdevs.org | Meet-ups that discuss bitcoin research and development | gathers
Bitshala | bitshala.org | A grassroots school for bitcoin developers in India | gathers
Chaincode Labs | chaincode.com | Research and teaching for bitcoin developers
Summer of Bitcoin | www.summerofbitcoin.org | Internships that bring students into open-source bitcoin
2140 | 2140.dev | A European foundation that employs bitcoin protocol developers
ISMOS | ismos.xyz | Bitcoin courses and residencies in Spanish`);
V(1, 'Private money', 'quiet', ['Cash, but online', 'Why your salary is nobody’s business', 'Paying privately, taxed honestly?', 'Zero knowledge, explained with an orange'], `
Monero | getmonero.org | Private digital money
Zcash | z.cash | Currency built on zero-knowledge proofs | product
GNU Taler | taler.net | Privacy-friendly electronic payments | product
Haveno | haveno.exchange | Peer-to-peer exchange for Monero | product
Tari | tari.com | Protocol for private digital assets | product
Monero Konferenco | www.monerokon.org | The Monero community's own conference | gathers
Feather Wallet | featherwallet.org | A free Monero desktop wallet | product
BasicSwap | basicswapdex.com | Swap coins directly, with no middleman | product
Firo | firo.org | A currency built for privacy | product
Grin | grin.mw | A lightweight private currency | product
Cake Wallet | cakewallet.com | A wallet that leaves the keys with you | product
Walletbeat | walletbeat.eth.limo | Independent ratings of Ethereum wallets | product
Sovright | sovright.com | Tools for choosing who sees your data; began with Zcash | product
Zcash Foundation | zfnd.org | A public charity that builds private money
ZecHub | zechub.wiki | Teaches Zcash in the open`);
V(1, 'Mutual aid and local money', 'trees', ['What do we owe each other when nobody is counting?', 'Can a gift economy survive this many strangers?', 'A fund for when the river floods', 'One hour of yours for one of mine', 'Free food, no questions'], `
Grassroots Economics | grassrootseconomics.org | Community currencies in Kenya and beyond | gathers
Sarafu Network | sarafu.network | Swapping community vouchers | product
Circles | aboutcircles.com | Money issued by people to each other | product
TimeBanks | timebanks.org | Trading hours instead of money | gathers
Mutual Aid Hub | mutualaidhub.org | Map of mutual aid groups | product
Food Not Bombs | foodnotbombs.net | Free shared meals as protest | road | gathers
Open Food Network | openfoodnetwork.org | Open platform for local food
Basic Income Earth Network | basicincome.org | Research and debate on basic income
Foodsharing | foodsharing.de | People saving food and giving it away | gathers
Zachraň jídlo | zachranjidlo.cz | Czech campaign against food waste
Ekumenická akademie | ekumakad.cz | Solidarity economy and fair trade in Czechia
No Name Kitchen | www.nonamekitchen.org | Food and care for people on the move | gathers
Community Exchange System | www.community-exchange.org | Local exchange groups around the world | gathers
Sardex | www.sardexpay.net | A mutual credit network from Sardinia | road | gathers
Bread Cooperative | bread.coop | Solidarity tools from a worker co-op | road
Schumacher Center | centerforneweconomics.org | Local currencies and community land | quiet
Duniter | duniter.org | Software behind the Ğ1, a currency its members create in equal shares | product
Community Forge | communityforge.net | Free sites for local exchange groups and time banks | product
Mutual Aid Disaster Relief | mutualaiddisasterrelief.org | Solidarity, not charity, after storms and floods
Refugees Welcome | refugees-welcome.net | Finds refugees a room in a shared home, not a camp
Cooperation Town | cooperation.town | Neighbours who buy their food together | gathers
Karrot | karrot.world | Tool for groups that save and share food | product
Solikyl | solikyl.se | Shared fridges on the streets of Sweden | gathers
Réseau Accorderie | accorderie.ca | An hour for an hour, in neighbourhoods across Quebec | gathers
Broodfonds | broodfonds.nl | Self-employed people who cover for each other when ill | gathers
Boston Ujima Project | ujimaboston.com | Neighbours vote on where their shared money goes | gathers
FoodCoops Österreich | foodcoops.at | Self-organised groups buying food straight from farms | gathers
Chiemgauer | www.chiemgauer.info | A regional currency in the south of Bavaria | gathers
Eusko | www.euskalmoneta.org | The local currency of the French Basque Country | gathers
BerkShares | berkshares.org | A local currency in the Berkshires | gathers
Buy Nothing Project | buynothingproject.org | Neighbours giving each other things
Freecycle | www.freecycle.org | Local groups passing things on for free
Freegle | www.ilovefreegle.org | Give it away instead of throwing it away
Little Free Library | littlefreelibrary.org | Take a book, share a book
Sol-Violette | www.sol-violette.fr | Toulouse's local currency | gathers
La Gonette | lagonette.org | Lyon's citizen currency | gathers
Timebanking UK | timebanking.org | Exchanging skills without money
hOurworld | www.hourworld.org | An international network of time banks`);
V(1, 'Co-ops', 'open', ['Buying the house together, for good', 'A platform its drivers own', 'Meetings that end on time', 'One member, one vote, many dishes'], `
Platform Cooperativism Consortium | platform.coop | Helps people start platform co-ops
International Cooperative Alliance | ica.coop | Voice of co-operatives worldwide
Smart | smart.coop | Co-op for freelancers and artists
DisCO | disco.coop | Distributed co-operative organisations
Enspiral | enspiral.com | Network of people doing meaningful work | gathers
Sensorica | sensorica.co | Open network for making hardware together
Mietshäuser Syndikat | syndikat.org | Houses that belong to the people living in them | gathers
Sdílené domy | sdilenedomy.cz | Czech network of collectively owned houses | gathers
habiTAT | habitat.servus.at | Self-managed housing in Austria | gathers
Radical Routes | www.radicalroutes.org.uk | A network of radical co-ops in Britain | gathers
CoTech | www.coops.tech | Tech co-ops working together | gathers
CoopCycle | coopcycle.org | Bike delivery co-ops | gathers
Cooperation Jackson | cooperationjackson.org | A solidarity economy in Mississippi | gathers
Mondragon | www.mondragon-corporation.com | Worker co-ops from the Basque Country
IWW | www.iww.org | A union for all workers | gathers
Microsolidarity | www.microsolidarity.cc | Small groups that look after each other | trees | gathers
RIPESS | ripess.org | World network of the solidarity economy
MOBA | moba.coop | Co-operative housing pioneers from central and south-eastern Europe | gathers
Exit to Community | e2c.how | How a start-up can end up belonging to its users | product
Guerrilla Translation | guerrillatranslation.org | Translators who run their own commons-minded co-op | gathers
Coopaname | coopaname.coop | Self-employed people in France sharing one co-operative | gathers
Cooperativa Integral Catalana | cooperativa.cat | Everything a life needs, organised from below | gathers
Community Economies | communityeconomies.org | Researchers of the economies that never make the news
Park Slope Food Coop | www.foodcoop.com | A Brooklyn grocery run by its members' own work | gathers
La Louve | cooplalouve.fr | A cooperative supermarket in Paris | gathers
US Federation of Worker Cooperatives | www.usworker.coop | The home of worker co-ops in the United States
BEES coop | www.bees-coop.be | A cooperative supermarket in Brussels | gathers
Supercoop Bordeaux | www.supercoop.fr | A supermarket run by its members | gathers
SuperQuinquin | www.superquinquin.fr | A members' supermarket in Lille | gathers
SuperCoop Berlin | www.supercoop.de | A members' supermarket in Berlin | gathers
Platform Coops | platformcoops.de | A co-op building shared digital infrastructure
Hypha Worker Co-op | hypha.coop | A worker co-op that builds technology together | gathers`);
V(1, 'Prediction and justice markets', 'road', ['Bet on whether this circle agrees', 'What does the crowd know?', 'A jury of strangers', 'When being right pays, who listens?'], `
Augur | augur.net | Decentralised prediction markets | product
Manifold | manifold.markets | Playful prediction markets | product
Metaculus | metaculus.com | Community forecasting | product
Kleros | kleros.io | Disputes settled by crowd juries | product
Degen Grupa | | Crypto degens from Plzeň | 1 atego | 1 truck
Samotsvety | samotsvety.org | A small team of forecasters
Seer | seer.pm | An open prediction market | product
Strato | strato.nexus | A blockchain for finance, prediction markets and games | product`);
V(1, 'Ethereum and public goods', 'road', ['Funding what everyone uses and nobody pays for', 'What would you fund with no committee?', 'What is Ethereum for, honestly?', 'Vote with your neighbour, not against them', 'Things built once and used by all'], `
Ethereum Foundation | ethereum.foundation | Supports Ethereum’s development
Protocol Guild | protocolguild.org | Funds Ethereum’s core contributors
Gitcoin | gitcoin.co | Funding for public goods
Giveth | giveth.io | Direct donations without a middleman
Octant | octant.app | Community-directed public goods funding | product
Safe | safe.global | Shared control of on-chain accounts | product
ENS | ens.domains | Names on Ethereum | product
Gnosis | gnosis.io | Open financial infrastructure | product
ETHPrague | ethprague.com | Ethereum builders meeting in Prague | gathers
Funding the Commons | fundingthecommons.io | Network for funding shared infrastructure
Web3 Foundation | web3.foundation | Research and grants for a decentralised web
Department of Decentralization | dod.ngo | Berlin collective behind ETHBerlin and Protocol Berg | gathers
Devcon | devcon.org | The Ethereum community's conference | gathers
EthStaker | ethstaker.org | Help for people running validators at home
ETHGlobal | ethglobal.com | Hackathons around the world | gathers
BuidlGuidl | buidlguidl.com | Builders teaching builders | gathers
ETHBEAT | ethbeat.org | An independent watchdog, formerly L2BEAT
Commons Stack | commonsstack.org | Tools for funding shared goods
Crypto Commons Association | www.crypto-commons.org | Meets in the Alps about digital commons | trees | gathers
1Hive | 1hive.org | A community funding public goods together
Greenpill Network | greenpill.network | Local chapters for regenerative projects | trees | gathers
ReFi DAO | refidao.com | Regenerative finance, locally rooted | trees | gathers
Security Alliance | securityalliance.org | Volunteers who answer when crypto is hacked
Flashbots | www.flashbots.net | Research into fairer, more private transactions
MetaMask | metamask.com | The wallet many people first meet Ethereum with | product
1kx | 1kx.capital | Research-driven investors in open networks | product
Consensys Diligence | diligence.security | Checks smart contracts for holes | product
ETHPanda | ethpanda.org | Network of Chinese-speaking Ethereum builders
Ethereum Silviculture Society | | Tends public goods the way others tend forests
Zisk | zisk.technology | Open-source tools for zero-knowledge proofs | product
ETHDenver | www.ethdenver.com | A large yearly Ethereum gathering | gathers
EthCC | ethcc.io | The Ethereum Community Conference in France | gathers
ETHWarsaw | www.ethwarsaw.dev | Ethereum builders meeting in Warsaw | gathers
ETH Belgrade | ethbelgrade.rs | An Ethereum event in the Balkans | gathers
ETHCluj | www.ethcluj.org | Ethereum community in Cluj-Napoca | gathers
SheFi | shefi.org | Teaches women about crypto and AI
ETHRome | ethrome.org | A hackathon in Rome, by builders for builders | gathers
ETH Bratislava | ethbratislava.com | A conference and hackathon in Slovakia | gathers
0xPARC | 0xparc.org | Research and experiments with programmable cryptography`);
V(1, 'Paying for the commons', 'open', ['Say thank you with money', 'How we got our first grant', 'Transparent budgets, awkward silences', 'Is a donation a job?'], `
Open Collective | opencollective.com | Transparent money for groups
Liberapay | liberapay.com | Recurring donations for creators
NLnet | nlnet.nl | Grants for an open internet
Open Technology Fund | opentech.fund | Supports internet freedom tools
FLOSS/fund | floss.fund | Grants for free software
Sovereign Tech Agency | www.sovereign.tech | German public money for open infrastructure
Open Source Collective | oscollective.org | A fiscal home for open-source projects
Open Source Pledge | opensourcepledge.com | Companies that pay their maintainers
Drips | www.drips.network | Streams money to the software you depend on | product
Hypercerts | hypercerts.org | Records who did good work and who funded it | product
Goteo | www.goteo.org | Crowdfunding for the commons
The Commons Conservancy | commonsconservancy.org | A legal home for projects that do not want to found one
GCC | www.gccofficial.org | A fund that keeps the digital commons going
Prototype Fund | prototypefund.de | Grants for open-source ideas in Germany`);

// ---- 2 Communication and identity
V(2, 'Nostr', 'road', ['One key, every app', 'Run a relay from your backpack', 'Zapping a stranger', 'What happens when nobody can ban you?'], `
Nostr | nostr.com | Social protocol controlled by its users
Damus | damus.io | Nostr app for iPhone, iPad and Mac | product
Primal | primal.net | Nostr app with a built-in wallet | product
nostr.build | nostr.build | Media hosting for Nostr | product
Coracle | coracle.social | A nostr app built around communities | product
Sovereign Engineering | soveng.com | Six weeks of building freedom tech together, on an island
Blossom | github.com/hzrd149/blossom | Photos and files kept on open servers, for nostr and beyond
Zapstore | zapstore.dev | An app store run on nostr
YakiHonne | yakihonne.com | Writing and media on nostr | product
Fountain | fountain.fm | Podcasts that pay their makers | product
Soapbox | soapbox.pub | Open tools for running your own community | product
NosFabrica | nosfabrica.com | Webs of trust for nostr | product`);
V(2, 'The fediverse', 'open', ['How do you moderate a room nobody owns?', 'Leaving a platform without losing your friends', 'Small servers, long friendships', 'Your timeline without an algorithm'], `
Mastodon | joinmastodon.org | Decentralised social network | product
ActivityPub Rocks | activitypub.rocks | Home of the protocol behind the fediverse | product
Pixelfed | pixelfed.org | Photo sharing without ads | product
PeerTube | joinpeertube.org | Video without a central platform | product
Lemmy | join-lemmy.org | Federated discussion communities | product
Social Web Foundation | socialwebfoundation.org | Works for a bigger, better fediverse
MastodonCzech | mastodonczech.cz | A Mastodon server for Czech speakers | gathers
DarkSheep | darksheep.info | A Czech gateway to Matrix and the fediverse | gathers
Mobilizon | mobilizon.org | Events and groups without a platform | product
Friendica | friendi.ca | A decentralised social network | product
Misskey | misskey-hub.net | A playful fediverse server from Japan | product
GoToSocial | gotosocial.org | A small, light fediverse server | product
Funkwhale | www.funkwhale.audio | Music and podcasts, federated | product
Castopod | castopod.org | Podcast hosting for the fediverse | product
Owncast | owncast.online | Run your own live stream | product
BookWyrm | joinbookwyrm.com | Reading together, without a shop | product
Bonfire | bonfirenetworks.org | Online spaces a community can own | product
social.coop | social.coop | A fediverse server run as a co-op | gathers
FediForum | fediforum.org | An unconference for the open social web | gathers
diaspora* | diasporafoundation.org | One of the first federated networks | product
chaos.social | chaos.social | A Mastodon server from around the Chaos Computer Club
Fosstodon | fosstodon.org | A Mastodon server for free software people
Hachyderm | hachyderm.io | A Mastodon server for people who work in tech
Ruby.social | ruby.social | A Mastodon server for Ruby programmers
Scholar Social | scholar.social | A Mastodon server for people who study things
kolektiva.social | kolektiva.social | A Mastodon server for anarchist collectives
Sunbeam City | sunbeam.city | A solarpunk corner of the fediverse
Merveilles | merveilles.town | A small town of artists and makers online
Mastodon NZ | mastodon.nz | A Mastodon server for New Zealand
Berlin Fediverse Day | berlinfedi.day | Talks and workshops about the fediverse at c-base | gathers`);
V(2, 'Open social protocols', 'open', ['Can a feed belong to its readers?', 'Moving house with all your followers', 'Gossip as a protocol', 'What do you only say face to face?'], `
AT Protocol | atproto.com | The open protocol behind Bluesky | product
Free Our Feeds | freeourfeeds.com | Campaign for social media in public hands
Farcaster | farcaster.xyz | Open social protocol | product
Lens | lens.xyz | On-chain social layer | product
Scuttlebutt | scuttlebutt.nz | Gossip protocol for offline-friendly friends | water
Blacksky | blackskyweb.xyz | Community-run tools on an open protocol
Muni Town | muni.town | A collective building the open social web | gathers
IndieWeb | indieweb.org | Your own website as your home | gathers
Neocities | neocities.org | Free, handmade websites | product
Gemini | geminiprotocol.net | A small, quiet alternative to the web | quiet | product
Mask Network | www.mask.io | A portal from social media to an open internet | product`);
V(2, 'Encrypted messengers', 'quiet', ['Being forgotten on purpose', 'Messages with no account and no number', 'Chatting when the internet is off', 'Letters, radio, relays: how we stayed in touch', 'One chat app to talk to them all?'], `
Signal | signal.org | Private messenger run by a non-profit | product
SimpleX | simplex.chat | Messenger without user IDs | product
Briar | briarproject.org | Messaging that works without the internet | product
Cwtch | cwtch.im | Metadata-resistant messaging | product
Session | getsession.org | Messenger without phone numbers | product
Matrix | matrix.org | Open network for secure communication
XMPP | xmpp.org | Open messaging standard
Delta Chat | delta.chat | Secure chat built on email | product
Jami | jami.net | Peer-to-peer calls and messages | product
Quiet | tryquiet.org | Team chat with no servers | product
Berty | berty.tech | Messages without internet or trust in a network | product
bitchat | bitchat.free | Chat over Bluetooth between nearby phones | product
Marmot | marmot.build | Encrypted group chats tied to nostr identities
Tox | tox.chat | Peer-to-peer calls and messages | product
Snikket | snikket.org | Private messaging for your own circle, on XMPP | product
Jitsi | jitsi.org | Open video calls | product
OnionShare | onionshare.org | Share files and chat over Tor | product
Status | status.app | Private messenger, wallet and browser in one | product`);
V(2, 'Identity you hold yourself', 'quiet', ['Who are you when nobody can verify it?', 'Eleven years under a pseudonym', 'Proving your age and nothing else', 'Signing each other’s keys'], `
Decentralized Identity Foundation | identity.foundation | Standards for identity you control
Solid | solidproject.org | Keep your data in your own store | product
OpenPGP | openpgp.org | Open standard for encrypted email | product
GnuPG | gnupg.org | Free encryption and signatures, since the nineties | product
Keyoxide | keyoxide.org | Prove which accounts are yours | product
MyData | mydata.org | People in charge of their personal data
BrightID | www.brightid.org | Prove you are one person, without saying who | product
ZKPassport | zkpassport.id | Prove a fact without showing the passport | product
Internet Identity Workshop | internetidentityworkshop.com | A long-running identity unconference | gathers
human.tech | human.tech | Digital identity and private payments, with people in control | product
Rarimo | rarimo.com | Prove your age or name without handing it over | product`);

// ---- 3 Sovereign knowledge
V(3, 'Keeping what matters', 'quiet', ['Books worth copying by hand', 'Saving a website the night before it dies', 'An encyclopedia for a school with no signal', 'What did your grandmother know that you don’t?', 'Shadow libraries: rescue or theft?'], `
Internet Archive | archive.org | Library of the web, books and recordings
Archive Team | wiki.archiveteam.org | Rescues websites before they vanish | gathers
Software Heritage | softwareheritage.org | Archive of the world’s source code
Kiwix | kiwix.org | Wikipedia and more, offline
Internet-in-a-Box | internet-in-a-box.org | A library that fits in a pocket | product
Project Gutenberg | gutenberg.org | Free e-books
Open Library | openlibrary.org | A page for every book | product
Webrecorder | webrecorder.net | Tools for saving websites whole | product
ArchiveBox | archivebox.io | Your own web archive | product
Data Rescue Project | www.datarescueproject.org | Saves public data before it disappears
SUCHO | www.sucho.org | Saves Ukrainian cultural heritage online
LibriVox | librivox.org | Volunteers reading public domain books aloud
Standard Ebooks | standardebooks.org | Carefully made free ebooks
Public Domain Review | publicdomainreview.org | Curiosities that belong to everyone | product
Monoskop | monoskop.org | A wiki for arts and studies | product
Long Now Foundation | longnow.org | Thinking in ten thousand years | trees
Video Game History Foundation | gamehistory.org | Keeps old games from vanishing
Stop Killing Games | www.stopkillinggames.com | Games you bought should keep working | road
Distributed Proofreaders | www.pgdp.net | Volunteers proofreading old books page by page
Internet Archive Europe | www.internetarchive.eu | A non-profit research library in the Netherlands`);
V(3, 'Shared knowledge', 'road', ['Mapping this field together, right now', 'Write the missing article', 'Lend your voice to a small language', 'Who decides what is true?'], `
Wikimedia ČR | wikimedia.cz | The Czech community around Wikipedia | gathers
OpenStreetMap | openstreetmap.org | The map anyone can edit | gathers
Creative Commons | creativecommons.org | Licences for sharing
Open Knowledge Foundation | okfn.org | Works for open data and knowledge
Common Voice | commonvoice.mozilla.org | Open voice data in many languages | product
OpenStreetMap.cz | openstreetmap.cz | The Czech mapping community | gathers
Humanitarian OpenStreetMap Team | www.hotosm.org | Maps where help is needed | gathers
CoMaps | www.comaps.app | Offline maps made by a community
MetaBrainz | metabrainz.org | Open music data
Open Food Facts | world.openfoodfacts.org | What is in your food, made public
iNaturalist | www.inaturalist.org | People recording nature together | trees | gathers
OpenAlex | openalex.org | An open index of the world's research | product
COMMUNIA | communia-association.org | Defends the public domain
Common Crawl | commoncrawl.org | An open copy of the web | product
The Maintainers | themaintainers.org | For those who keep things going after the launch party
Wikimedia Deutschland | www.wikimedia.de | The German community around free knowledge | gathers
Wikimedia Polska | wikimedia.pl | The Polish community around Wikipedia | gathers`);
V(3, 'Search you control', 'quiet', ['Searching without being watched', 'The web that search engines forgot', 'Finding things by asking people'], `
SearXNG | docs.searxng.org | Private search you can host yourself
Marginalia | marginalia-search.com | Independent search for the small web | product
YaCy | yacy.net | A search engine run by its users
OpenWebSearch.eu | openwebsearch.eu | An open European web index | product
Mojeek | www.mojeek.com | An independent search engine | product`);
V(3, 'Learning without permission', 'trees', ['A school with no headteacher: who has tried it?', 'Teach me the thing you know best', 'What children decided when we let them', 'Unlearning, outdoors'], `
EUDEC | eudec.org | European democratic education community | gathers
P2PU | p2pu.org | Learning circles run by peers | gathers
Sudbury Valley School | sudburyvalley.org | Self-directed education since 1968 | gathers
Svoboda učení | svobodauceni.cz | Czech self-directed education | gathers
Alliance for Self-Directed Education | www.self-directed.org | Learning led by the learner
Summerhill | www.summerhillschool.co.uk | A century of a school run by its children | gathers
Hack Club | hackclub.com | Teenagers making things | gathers
Recurse Center | www.recurse.com | A retreat for programmers | quiet | gathers
School of Machines | www.schoolofma.org | Art and technology school in Berlin | gathers
School for Poetic Computation | sfpc.study | Code, poetry and politics | gathers
Czechitas | www.czechitas.cz | Teaches women in Czechia to code | road | gathers
Ecoversities | ecoversities.org | Alliance of people and places rethinking what a university is
Code Club | codeclub.org | Free coding clubs for young people | gathers
R-Ladies | rladies.org | Local groups for women and gender minorities who use R | gathers
codebar | codebar.io | Free coding workshops for people underrepresented in tech | gathers
Jugend hackt | jugendhackt.org | Young people who want to improve the world with code | gathers
Chaos macht Schule | www.ccc.de/schule | Hackers from the Chaos Computer Club visiting schools | gathers`);
V(3, 'Publishing under pressure', 'open', ['Protecting a source', 'A leak, step by step', 'Reporting from a place without a free press', 'Filming the police and staying safe'], `
Freedom of the Press Foundation | freedom.press | Defends press freedom
SecureDrop | securedrop.org | Lets sources send documents safely | product
GlobaLeaks | globaleaks.org | Open software for whistleblowing sites | product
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
GreatFire | greatfire.org | Tracks and gets around Chinese censorship
Hacks/Hackers | hackshackers.com | Journalists and technologists who build together | gathers
Voxpot | www.voxpot.cz | Czech reporting that connects home with the world`);

// ---- 4 Anti-institutional principles
V(4, 'Cypherpunks and crypto-anarchists', 'road', ['What did the cypherpunks get wrong?', 'Reading the manifesto out loud', 'Cypherpunks write code. What do the rest of us do?', 'Private by default, public by choice'], `
Paralelná Polis | paralelnapolis.sk | Crypto-anarchist space in Slovakia | gathers
Logos | logos.co | Technology for parallel societies | product
CryptoParty | cryptoparty.in | Learn encryption from each other | gathers
Dark Prague | dark.events | Grew out of the Institute of Cryptoanarchy | gathers
Institute of Free Technology | free.technology | Start-up studio defending digital liberties | product`);
V(4, 'Free cities', 'open', ['Start a country, bring a tent', 'Can you leave without going anywhere?', 'What a private city still can’t buy', 'Exit, voice, or a boat'], `
Liberland | liberland.org | Self-declared republic on the Danube | gathers
Free Cities Foundation | free-cities.org | Supports self-governing territories
Próspera | prospera.co | Semi-autonomous city project in Honduras | product
Montelibero | montelibero.org | Libertarian community in Montenegro | gathers
The Seasteading Institute | seasteading.org | Works for floating communities | water
Free State Project | www.fsp.org | Moves people who love liberty to one state | gathers
Network School | ns.com | A campus for a start-up society | gathers
Charter Cities Institute | chartercitiesinstitute.org | Studies new cities with new rules
Užupis | uzhupisembassy.eu | An artists' republic in Vilnius | gathers
Christiania | www.christiania.org | A free town in Copenhagen since 1971 | gathers`);
V(4, 'Anarchists and autonomists', 'trees', ['When is a rule worth keeping?', 'An anarcho-capitalist and an autonomist split a bill', 'A squat that lasted six years', 'What institutions do well, honestly', 'Can we agree on anything at all?'], `
CrimethInc. | crimethinc.com | Decentralised anarchist network | gathers
The Anarchist Library | theanarchistlibrary.org | Archive of anarchist texts | product
Center for a Stateless Society | c4ss.org | Left-libertarian market anarchism
Calafou | calafou.org | Post-capitalist colony in an old Catalan factory | gathers
Anarchistická federace | www.afed.cz | The Czech anarchist federation | gathers
Anarchistický festival knihy | anarchistbookfair.cz | The Prague anarchist bookfair | gathers
Trhlina | trhlina.org | A self-run community centre in Prague | gathers
Rozbrat | www.rozbrat.org | A squat in Poznań since the nineties | gathers
Metelkova | www.metelkovamesto.org | An autonomous centre in Ljubljana | gathers
libcom.org | libcom.org | A library of workers' struggles | product
Freedom Press | freedompress.org.uk | Anarchist publisher in London since 1886
sub.media | sub.media | Anarchist films
Institute for Social Ecology | social-ecology.org | Popular education for a free, ecological society | gathers
squat.net | squat.net | News from squatted places | product
Hackmeeting | hackmeeting.org | Italian hackers, meeting in squats | gathers
Cowley Club | www.cowley.club | A do-it-yourself social centre in Brighton | gathers
56a Infoshop | 56a.org.uk | A radical social centre in south London | gathers
Rote Flora | www.rote-flora.de | An autonomous cultural centre in Hamburg | gathers
Can Masdeu | canmasdeu.net | A squatted community in the hills above Barcelona | gathers
Forte Prenestino | forteprenestino.net | An occupied fort and social centre in Rome | gathers`);
V(4, 'Agorists and the counter-economy', 'road', ['What did you last trade without a receipt?', 'Do you need permission to bake bread?', 'Which colour is your market?', 'How eight people can look after each other', 'An agora is a place before it is a theory'], `
Freedom Cells | freedomcells.org | Local groups of about eight who organise themselves | gathers
Hack Liberty | hackliberty.org | Cypherpunks, engineers and philosophers who run private services
Really Really Free Market | en.wikipedia.org/wiki/Really_Really_Free_Market | Markets where everything is given and nothing is sold | gathers
Monerotopia | monerotopia.com | A Monero conference with a market that takes Monero | gathers
Molinari Institute | praxeology.net/molinari.htm | Promotes the philosophy of market anarchism
XmrBazaar | xmrbazaar.com | A marketplace for things and services, paid in Monero | product`);
V(4, 'Libertarians', 'road', ['What would make you change your mind?', 'The smallest state that still works', 'Markets for things we never sold before'], `
Students For Liberty | studentsforliberty.org | Network of pro-liberty students | gathers
Mises.cz | mises.cz | Czech home of Austrian economics
Liberální institut | libinst.cz | Czech classical liberal institute
INESS | iness.sk | Slovak institute for economic freedom
Atlas Network | www.atlasnetwork.org | Connects freedom think tanks
FEE | fee.org | Free-market education
Svobodný přístav | pristav.urza.cz | Czech home port for anarcho-capitalists, where anyone may anchor in peace | gathers`);
V(4, 'Lunarpunks', 'trees', ['Reading the lunarpunk manifesto in the dark', 'Solarpunk by day, lunarpunk by night', 'An anonymous DAO: who is in it?', 'Building the counter-economy'], `
LunarDAO | lunardao.net | A lunarpunk DAO that funds privacy tools
DarkFi | dark.fi | An anonymous network, chat and tools for communities`);

// ---- 5 Security and privacy
V(5, 'Anonymity networks', 'quiet', ['Three hops and a cup of tea', 'Hiding in a crowd, explained by a crowd', 'Run a relay from the spare room', 'Who else gets watched when you are?', 'Measuring censorship from your kitchen'], `
Tor Project | torproject.org | Anonymity online
Nym | nym.com | Mixnet and decentralised VPN | product
I2P | i2p.net | The Invisible Internet Project
Tails | tails.net | Private system on a USB stick
Whonix | whonix.org | Operating system routed through Tor
Mullvad | mullvad.net | VPN that needs no account details | product
OONI | ooni.org | Measures internet censorship
HOPR | hoprnet.org | A private messaging layer for the internet | product
Katzenpost | katzenpost.network | A mix network that hides who talks to whom | product
Emerald Onion | emeraldonion.org | A non-profit running Tor relays | gathers
Nos oignons | nos-oignons.net | Community-funded Tor exits in France | gathers
Applied Privacy | applied-privacy.net | Privacy services from Austria
Unredacted | unredacted.org | Helps people get around censorship
IVPN | www.ivpn.net | A VPN that wants to know nothing | product`);
V(5, 'Devices you can trust', 'power', ['Set up a phone that doesn’t report home', 'Your threat model in ten minutes', 'What boots before your computer does?', 'Ten more years for an old phone'], `
GrapheneOS | grapheneos.org | Private, secure mobile system
Qubes OS | qubes-os.org | Reasonably secure operating system
coreboot | coreboot.org | Open firmware
Nura | nura.eco | Linux for phones, formerly postmarketOS
F-Droid | f-droid.org | Free and open Android apps
CalyxOS | calyxos.org | A private Android
Guardian Project | guardianproject.info | Apps for people who are watched
/e/ | e.foundation | Phones without Google | product
LineageOS | lineageos.org | Keeps old phones alive
UBports | www.ubports.com | Ubuntu Touch, kept alive by its community
Mobian | mobian.org | Debian for phones
IzzyOnDroid | izzyondroid.org | A trusted source of Android apps
Libreboot | libreboot.org | Free firmware for old laptops
Betrusted | betrusted.io | A small device you can inspect yourself | product
Tillitis | www.tillitis.se | An open security key from Sweden | product
Nitrokey | www.nitrokey.com | Open security keys | product`);
V(5, 'Everyday encryption', 'open', ['Encrypt a letter by hand', 'Passwords: a confession circle', 'Spot the phishing mail', 'Keys, and who holds them when you die'], `
WireGuard | wireguard.com | Simple, modern VPN tunnel | product
Let’s Encrypt | letsencrypt.org | Free certificates for every website | product
KeePassXC | keepassxc.org | Offline password manager | product
VeraCrypt | veracrypt.io | Disk encryption | product
CryptPad | cryptpad.org | End-to-end encrypted documents | product
Reproducible Builds | reproducible-builds.org | Proving software matches its source
Proton Foundation | proton.me/foundation | Non-profit behind Proton
Cryptomator | cryptomator.org | Encrypts your files before the cloud sees them | product
Ente | ente.com | Encrypted photos and codes | product
Tuta | tuta.com | Encrypted email and calendar | product
Rosenpass | rosenpass.eu | Keeps VPNs safe from future computers | product
uBlock Origin | github.com/gorhill/uBlock | An ad and tracker blocker | product
OSTIF | ostif.org | Security audits for open source
Fileverse | fileverse.io | Encrypted documents, written together
Brave | brave.com | A browser that blocks ads and trackers | product
Ludlow Institute | www.ludlowinstitute.org | Teaches people to protect their privacy
NeverLocal | neverlocal.com | Explored the frontier of quantum cryptography | product
Techlore | www.techlore.tech | Privacy and security explained for everybody`);
V(5, 'Web3 privacy', 'road', ['Is a public ledger compatible with a private life?', 'Prove it without showing it', 'Privacy as a team sport', 'Donating without leaving a trace'], `
Web3Privacy Now | web3privacy.info | Community defending privacy in web3 | gathers
Privacy Stewards of Ethereum | pse.dev | Privacy research for Ethereum
Aztec | aztec.network | Private apps on Ethereum | product
Privacy Guides | privacyguides.org | Non-profit guides to staying private
RAILGUN | railgun.org | Private transactions on public chains | product
0xbow | 0xbow.io | Privacy pools for Ethereum | product
Noir | noir-lang.org | A language for private apps | product
ZK Hack | zkhack.dev | Learn zero knowledge by breaking it | gathers
ZKProof | zkproof.org | Open standards for zero knowledge | quiet
Anoma | anoma.net | An operating system for many chains | product
rotki | rotki.com | Track your crypto without telling anyone | product
Armada | armada.wtf | Crowdfunded privacy for stablecoins | product
Fairblock | www.fairblock.network | Confidential transactions for blockchains | product
FAT Solutions | fatsolutions.xyz | Zero-knowledge tools people can actually use | product
Fhenix | www.fhenix.io | Lets Ethereum compute on encrypted data | product
Fluidkey | www.fluidkey.com | Private payments through stealth addresses | product
INTMAX | intmax.io | A private payments layer on Ethereum | product
EthSystems | ethsystems.org | Confidential systems for institutions on Ethereum
Palliora | palliora.org | Finance and AI on data nobody else can see | product
Privacy Pools | privacypools.com | Private payments on public chains | product
Shutter Network | shutter.network | Threshold encryption against front-running | product
Taceo | taceo.io | Adds privacy to blockchains already in use | product
Teleport Computer | router.teleport.computer | Cryptography turned into working systems | product
Warptoad | warptoad.org | One crowd to hide in, across many chains | product`);
V(5, 'Digital rights', 'road', ['How a bad law gets stopped', 'What would you tell a minister in two minutes?', 'Reading your own data, all 400 pages', 'Sue them, politely', 'Cameras on our street'], `
Electronic Frontier Foundation | eff.org | Defends rights in the digital world
European Digital Rights | edri.org | Network of digital rights groups
Access Now | accessnow.org | Digital rights for people at risk
noyb | noyb.eu | Enforces European privacy rights
Iuridicum Remedium | iure.org | Czech human and digital rights group
epicenter.works | epicenter.works | Austrian digital rights group
La Quadrature du Net | laquadrature.net | Defends freedoms online in France
Digitalcourage | digitalcourage.de | German privacy campaigners since 1987 | gathers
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
Plexos Institute | www.plexosinstitute.org | Public digital infrastructure for Latin America
Association for Progressive Communications | www.apc.org | A network using the internet for social justice
Paradigm Initiative | paradigmhq.org | Digital rights and inclusion in Africa
IT-Pol | www.itpol.dk | Danish digital rights association
Xnet | xnet-x.net | Digital rights from Barcelona
EFN | efn.no | Electronic Frontier Norway
Effi | effi.org | Electronic Frontier Finland
PrivacyWeek | privacyweek.at | A week about privacy, in Austria | gathers
Winterkongress | www.digitale-gesellschaft.ch | Yearly congress of the Swiss Digitale Gesellschaft | gathers
FIfF | www.fiff.de | Computer scientists for peace and social responsibility | gathers
Bits & Bäume | bits-und-baeume.org | A movement for digital life that lasts | gathers`);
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
Sentinel Alliance | www.sentinelalliance.org | Spyware victims and experts fighting spyware
Digital Rights Community | www.digitalrights.community | Meeting place for people who defend digital rights | gathers`);

// ---- 6 Coordination without hierarchy
V(6, 'DAOs', 'road', ['A treasury with no treasurer', 'What went wrong in ours', 'Voting is the easy part', 'Exit over voice?'], `
Aragon | aragon.org | Tools for on-chain organisations | product
DAOhaus | daohaus.club | Community tools for DAOs
Colony | colony.io | Shared finance tools for teams | product
Nouns | nouns.wtf | One Noun every day, spent together
DAOstar | daostar.org | Standards and research for DAOs
Snapshot | snapshot.org | Off-chain voting | product
Metagov | metagov.org | Laboratory for digital governance
RaidGuild | www.raidguild.org | A guild of web3 builders | gathers
Developer DAO | www.developerdao.com | Developers learning together | gathers
Hats Protocol | www.hatsprotocol.xyz | Roles a community can give and take back | product
BlockchainGov | blockchaingov.eu | Research into how blockchains are really governed
SeeDAO | seedao.xyz | Chinese-speaking community learning and building together | gathers
Jito | www.jito.network | Network infrastructure for Solana, run by a DAO | product
Factory Labs | | Studies incentives and how people coordinate
Ethereum Governance AI | x.com/EthereumGovAI | Tries out AI in decentralised governance | product`);
V(6, 'Deciding together', 'open', ['Decide something together before the soup is ready', 'Consent is not agreement', 'Where do we disagree less than we think?', 'A town that writes its own budget', 'Who does the dishes in a do-ocracy?'], `
Loomio | loomio.com | Decisions without endless meetings | product
Decidim | decidim.org | Participatory democracy platform from Barcelona | product
Polis | pol.is | Finds common ground in big groups | product
Sociocracy For All | sociocracyforall.org | Shared governance by consent | gathers
RadicalxChange | radicalxchange.org | Advances participatory governance
Democracy Earth | democracy.earth | Governance for borderless democracies
Hylo | hylo.com | Coordination for purpose-driven groups | product
P2P Foundation | p2pfoundation.net | Studies commons and peer production
Commons Network | commonsnetwork.org | Dutch think tank for the commons
Institut H21 | www.ih21.org | Czech institute for better voting
Sortition Foundation | www.sortitionfoundation.org | Citizens chosen by lottery
DemocracyNext | www.demnext.org | New institutions for citizens' assemblies
CONSUL Democracy | consuldemocracy.org | Open participation software for cities | product
Citizen OS | citizenos.com | Group decisions online | product
Collective Intelligence Project | www.cip.org | Decisions about technology, made together
Murmurations | murmurations.network | Helps communities find each other | product
Newspeak House | newspeak.house | London college and home for political technologists | gathers
CommunityRule | communityrule.info | Write down how your group decides, on one page | product
OpenCivics | opencivics.co | Network of people working on civic infrastructure
Communecter | communecter.org | Free social network for a town and its commons | product
Network Nations | networknations.network | Self-governing communities that need no territory
Vocdoni | vocdoni.io | Open-source online voting anyone can verify | product`);
V(6, 'Pop-up villages', 'road', ['What happens in week three', 'A town for one month', 'Who cooks in a network state?', 'Coming back to ordinary life'], `
Edge City | edgecity.live | Frontier tech community in pop-up villages | gathers
Zuzalu City | zuzalu.city | Tools for pop-up city communities | product
Cabin | cabin.city | Network city of neighbourhoods | trees | gathers
Commons Hub Brussels | commonshub.brussels | Shared space for communities | gathers
Edge Esmeralda | www.edgeesmeralda.com | A month-long village in California | gathers
Zuitzerland | www.zuitzerland.ch | A pop-up village in the Swiss Alps | gathers
Invisible Garden | invisible.garden | A travelling school for Ethereum developers | gathers
Crecimiento | crecimiento.build | Pop-up city and tech community in Argentina | gathers
Commons Hub | www.commons-hub.at | A communal guesthouse in the Austrian Alps | trees | gathers
Frontier Tower | frontiertower.io | A sixteen-floor vertical village | gathers
ShanhaiWoo | shanhaiwoo.com | A month-long pop-up village | gathers
Ipê City | ipe.city | A frontier tech community that began in Brazil | gathers`);
V(6, 'Living together', 'trees', ['Thirty years in the same village', 'Conflict, slowly', 'How we share a kitchen, a car and a dog', 'Planting for people we won’t meet'], `
Global Ecovillage Network | ecovillage.org | Ecovillages around the world | gathers
Tamera | tamera.org | Peace research village in Portugal | gathers
Traditional Dream Factory | traditionaldreamfactory.com | Regenerative village in Portugal | gathers
Burning Man Project | burningman.org | Do-ocracy, gifting and participation | open | gathers
Zeměsouznění | www.zemesouzneni.cz | Building a Czech ecovillage | gathers
Auroville | auroville.org | An experimental town in India | gathers
Findhorn | www.findhorn.org | A spiritual community in Scotland | gathers
Sieben Linden | siebenlinden.org | An ecovillage in Germany | gathers
ZEGG | www.zegg.de | A community and seminar centre near Berlin | gathers
Kommuja | www.kommuja.de | A network of political communes in Germany | gathers
Suderbyn | suderbyn.se | An ecovillage on a Swedish island | gathers
Longo maï | www.prolongomaif.ch | Farming co-operatives since 1973 | gathers
Foundation for Intentional Community | www.ic.org | A directory of ways to live together
Transition Network | transitionnetwork.org | Towns preparing for a different future | gathers
Closer | closer.earth | Tools for regenerative villages | product
Cloughjordan Ecovillage | thevillage.ie | Ecovillage beside an old Irish town | gathers
Dancing Rabbit | dancingrabbit.org | Ecovillage in rural Missouri | gathers
Liminal Village | liminalvillage.com | Open-source village in central Italy | gathers
Kommune Niederkaufungen | kommune-niederkaufungen.de | Some 80 people with one shared purse | gathers
Lakabe | lakabe.org | Village in the Basque mountains, brought back to life by its squatters | gathers
LILAC | lilac.coop | Straw-bale homes in Leeds with rent tied to income | gathers
Can Batlló | canbatllo.org | Factory in Barcelona taken over by its neighbours | gathers
Communa | communa.be | Turns empty buildings in Brussels into places for people | gathers
Holzmarkt 25 | holzmarkt.com | A village by the river in the middle of Berlin | gathers
Hôtel Pasteur | hotelpasteur.fr | A house in Rennes lent to whoever wants to try something | gathers
Life Itself | lifeitself.org | Shared homes and research for a wiser society
SquareOne Villages | squareonevillages.org | Tiny-home villages owned as co-ops | gathers
Mother AI | www.hellomother.co.uk | One shared place for a family’s calendar, meals and tasks | product
Kanthaus | kanthaus.online | A shared house in Germany that saves and shares things | gathers
Twin Oaks | www.twinoaks.org | An income-sharing community in Virginia since 1967 | gathers
East Wind | www.eastwind.org | A cooperative community in the Ozarks | gathers
Torri Superiore | www.torri-superiore.org | A restored medieval village in Liguria, now an ecovillage | gathers
Damanhur | www.damanhur.org | A spiritual community in northern Italy | gathers
Schloss Tempelhof | www.schloss-tempelhof.de | A village community in southern Germany | gathers
Tinkers Bubble | www.tinkersbubble.org | An off-grid woodland community in England | gathers
Lammas | lammas.org.uk | Low-impact smallholdings in west Wales | gathers
Earthaven | www.earthaven.org | A mountain ecovillage near Asheville | gathers
Arcosanti | www.arcosanti.org | An experimental town in the Arizona desert | gathers
Svanholm | svanholm.dk | A large Danish collective | gathers
GEN Europe | gen-europe.org | The European ecovillage network | gathers
UK Cohousing Network | cohousing.org.uk | Neighbourhoods designed and run by those who live there
CoHousing Alliance | cohousingalliance.org | Community-rich housing in the United States
Dyssekilde | www.dyssekilde.dk | One of Denmark's oldest ecovillages | gathers
Lebensgarten | www.lebensgarten.de | An ecovillage in Steyerberg | gathers
RIVE | www.ecovillaggi.it | The Italian network of ecovillages | gathers
VrijCoop | vrijcoop.org | Dutch housing co-ops helping each other | gathers
Sostre Cívic | sostrecivic.coop | Cooperative housing in Catalonia | gathers
ECOLISE | www.ecolise.eu | European network of community-led initiatives
Habitat Participatif France | www.habitatparticipatif-france.fr | People building and running homes together
Colibris | colibris-lemouvement.org | A French movement where everyone does their part
Edgeryders | edgeryders.eu | A large community of changemakers and activists`);
V(6, 'Land and bioregions', 'trees', ['Which river do you live on?', 'Who looks after a field that belongs to nobody?', 'Borders drawn by water', 'What grew here before the car park?', 'Buying land so that nobody can sell it'], `
Commonland | commonland.com | Restores whole landscapes together with those who live there
Bioregional Weaving Labs | bioregionalweavinglabs.org | Regions across Europe learning to mend their land together
Design School for Regenerating Earth | design-school-for-regenerating-earth.mn.co | Study groups organised by watershed instead of by country
Regen Network | regen.network | Public ledger for the care of land | product
OASA | oasa.earth | Buys land out of the market, for good
Fibershed | fibershed.org | Clothes grown, dyed and sewn in one region | gathers
Solidarische Landwirtschaft | solidarische-landwirtschaft.org | Farms in Germany paid for by the people they feed | gathers
farmOS | farmos.org | Free software for keeping track of a farm | product
Local Futures | localfutures.org | Has argued for local economies since the seventies
Sarvodaya | sarvodaya.org | Village self-help movement in Sri Lanka | gathers
Kokoza | www.kokoza.cz | Composting and growing food in Czech towns | gathers
Terre de Liens | terredeliens.org | Buys farmland so that it stays farmed | gathers
Kulturland | www.kulturland.de | A co-op that holds land for ecological farms | gathers
Navdanya | www.navdanya.org | Seed keeping and organic farming in India | gathers
La Via Campesina | viacampesina.org | The international peasants' movement | gathers
AMAP | reseau-amap.org | French groups who share a farm's harvest | gathers
Incredible Edible | www.incredibleedible.org.uk | Growing food in public places for anyone to pick | gathers
Community Land Trust Network | www.communitylandtrusts.org.uk | Land held by and for a community
KPZinfo | kpzinfo.cz | Czech community-supported agriculture
Ekozahrady | ekozahrady.com | A Czech permaculture garden that teaches | gathers
AMPI | www.asociaceampi.cz | A Czech association for local food and the land it grows on | gathers
Regens Unite | www.regensunite.com | A network of local communities that work on regeneration | gathers
Limity jsme my | limityjsmemy.cz | A Czech climate justice movement | gathers`);
V(6, 'Hosting strangers', 'road', ['How do you make a friend after thirty?', 'Best stranger you ever slept near', 'Tell me about your town', 'Trust, without stars'], `
Couchers | couchers.org | Non-profit couch surfing | gathers
Trustroots | trustroots.org | Travellers hosting each other | gathers
BeWelcome | www.bewelcome.org | Free hospitality, run by volunteers | gathers
Servas | servas.org | Hosts and travellers for peace since 1949 | gathers
Warmshowers | www.warmshowers.org | Hosts for touring cyclists | gathers
Pasporta Servo | www.pasportaservo.org | Esperanto speakers hosting each other | gathers
Hitchwiki | hitchwiki.org | The hitchhikers' own guide`);
V(6, 'Watching the state', 'road', ['Read a public contract with us', 'What the town spent last year', 'Asking the state a question it must answer', 'Code for your own street'], `
Hlídač státu | www.hlidacstatu.cz | Watches Czech public contracts and spending
Oživení | oziveni.cz | Czech anti-corruption lawyers and analysts
Slovensko.Digital | slovensko.digital | Better digital services in Slovakia
K-Monitor | k-monitor.hu | Follows public money in Hungary
Code for All | codeforall.org | A network of civic tech groups | gathers
mySociety | www.mysociety.org | Tools for asking those in power
g0v | g0v.tw | Taiwan's civic hackers | gathers
Nadace OSF | osf.cz | Supports democracy in Czechia
NESEHNUTÍ | nesehnuti.cz | Independent social and ecological movement in Brno | gathers
Code for Germany | codefor.de | Local groups building civic tech in German towns | gathers
Code for Japan | codeforjapan.org | Japan's civic tech community | gathers
Code for Africa | codeforafrica.org | Civic technology and data across Africa
OpenUp | openup.org.za | Civic technology from South Africa
Rekonstrukce státu | www.rekonstrukcestatu.cz | Czech campaign for laws against corruption`);

// ---- 7 Parallel structures and creative practice
V(7, 'Hackerspaces', 'power', ['Learn to solder in twenty minutes', 'Fix a laptop that won’t start', 'Lock picking for beginners', 'A radio out of a biscuit tin', 'Keeping the space open: rent, keys, drama', 'It worked an hour ago'], `
brmlab | brmlab.cz | Prague hackerspace | gathers
Bordel | bordel.wtf | Hackerspace where technology meets art, run as a do-ocracy | gathers
Base48 | base48.cz | Brno hackerspace | gathers
metalab | metalab.at | Vienna hackerspace | gathers
Chaos Computer Club | ccc.de | Europe’s largest hacker association | gathers
c-base | c-base.org | Crashed space station under Berlin | gathers
Progressbar | progressbar.sk | Bratislava hackerspace and coworking | gathers
Warszawski Hackerspace | hackerspace.pl | Warsaw hackerspace | gathers
Noisebridge | noisebridge.net | San Francisco hackerspace | gathers
Sudo Room | sudoroom.org | Oakland hackerspace | gathers
Chaosdorf | chaosdorf.de | Düsseldorf hackspace | gathers
hackerspaces.org | hackerspaces.org | Directory of hackerspaces worldwide | product
ChaosZone | chaoszone.cz | Hackerspaces of eastern Germany and further east | gathers
realraum | realraum.at | Hackerspace in Graz | gathers
DevLoL | devlol.org | Hackerspace in Linz | gathers
H.A.C.K. | hsbp.org | Hackerspace in Budapest | gathers
Hackerspace Kraków | hackerspace-krk.pl | Hackerspace in Kraków | gathers
Hackerspace Wrocław | hswro.org | Hackerspace in Wrocław | gathers
Hackerspace Trójmiasto | hs3.pl | Hackerspace on the Polish coast | gathers
Entropia | entropia.de | The Chaos Computer Club in Karlsruhe | gathers
xHain | x-hain.de | Hack and make space in Berlin | gathers
Heart of Code | heartofcode.org | Feminist hackspace in Berlin | gathers
Hackerspace Brussels | hsbxl.be | Hackerspace in Brussels | gathers
RevSpace | revspace.nl | Hackerspace in The Hague | gathers
Technologia Incognita | techinc.nl | Hackerspace in Amsterdam | gathers
Hack42 | hack42.nl | Hackerspace in Arnhem | gathers
syn2cat | syn2cat.lu | Luxembourg’s hackerspace, now at Warp3 in Differdange | gathers
Tetalab | www.tetalab.org | Hackerspace in Toulouse | gathers
Hackeriet | hackeriet.no | Hackerspace in Oslo | gathers
init Lab | initlab.org | Hackerspace in Sofia | gathers
hackerspace.gr | www.hackerspace.gr | Hackerspace in Athens | gathers
Nottinghack | nottinghack.org.uk | Hackspace in Nottingham | gathers
NYC Resistor | www.nycresistor.com | Hackerspace in Brooklyn | gathers
MacGyver | macgyver.siliconhill.cz | Student tinkerers in Prague who solder together | gathers
London Hackspace | london.hackspace.org.uk | A community-run workshop in London | gathers
TOG | www.tog.ie | Dublin hackerspace | gathers
Pumping Station: One | pumpingstationone.org | Chicago hackerspace | gathers
Hacklab.to | hacklab.to | Toronto hackerspace | gathers
Dim Sum Labs | www.dimsumlabs.com | Hong Kong hackerspace since 2011 | gathers
Bitlair | bitlair.nl | Hackerspace in Amersfoort | gathers
ACKspace | ackspace.nl | Hackerspace in Heerlen | gathers
Attraktor | attraktor.org | Makerspace in Hamburg | gathers
flipdot | flipdot.org | Hackspace in Kassel | gathers
shackspace | www.shackspace.de | Hackerspace in Stuttgart | gathers
LeineLab | leinelab.org | Hacker and maker space in Hannover | gathers
Bytespeicher | technikkultur-erfurt.de | Hackspace in Erfurt | gathers
Coredump | www.coredump.ch | Hacker and maker space in Rapperswil-Jona | gathers
FIXME | fixme.ch | Hackerspace in Lausanne | gathers
Radiona | radiona.org | A do-it-yourself culture association in Zagreb | gathers
Helsinki Hacklab | helsinki.hacklab.fi | A shared workshop in Helsinki | gathers
k-space | www.k-space.ee | Hackerspace in Tallinn | gathers
Technarium | technarium.lt | Hackerspace in Vilnius | gathers
Kaunas Makerspace | makerspace.lt | Open workshops in Kaunas | gathers
Bitraf | bitraf.no | Makerspace in Oslo | gathers
Open Space Aarhus | osaa.dk | Hackerspace in Aarhus | gathers
Freeside Atlanta | freesideatlanta.org | Makerspace in Atlanta | gathers
HacDC | www.hacdc.org | Hackerspace in Washington | gathers
Double Union | www.doubleunion.org | A hackerspace for women and non-binary people in San Francisco | gathers
Nova Labs | www.nova-labs.org | Community makerspace in Virginia | gathers
HeatSync Labs | www.heatsynclabs.org | Community hackerspace in Arizona | gathers
Hive13 | hive13.org | Makerspace in Cincinnati | gathers
Milwaukee Makerspace | milwaukeemakerspace.org | Makerspace in Milwaukee | gathers
Connected Community HackerSpace | www.hackmelbourne.org | Hackerspace in Melbourne | gathers
Starship Factory | starship-factory.ch | Makerspace in Basel | gathers
Bitwäscherei | bitwaescherei.ch | Hackerspace collective in Zurich | gathers
NURDspace | nurdspace.nl | Hackerspace in Wageningen | gathers
TkkrLab | www.tkkrlab.com | Hackerspace in Enschede | gathers
Randomdata | randomdata.nl | Hackerspace in Utrecht | gathers
Pixelbar | www.pixelbar.nl | Hackerspace in Rotterdam | gathers
Hackerspace Gent | 0x20.be | Hackerspace in Ghent | gathers
VoidWarranties | voidwarranties.be | Hackerspace in Antwerp | gathers
Le Loop | leloop.org | Hackerspace in central Paris | gathers
Electrolab | www.electrolab.fr | A large hackerspace in Nanterre | gathers
Hackerspace Saarbrücken | hacksaar.de | Hackerspace in Saarbrücken | gathers
RaumZeitLabor | raumzeitlabor.de | Hackerspace in Mannheim | gathers
Toppoint | toppoint.de | The hackers of Kiel | gathers
Chaotikum | chaotikum.org | Hackers in Lübeck | gathers
Netz39 | www.netz39.de | Hackerspace in Magdeburg | gathers
Krautspace | kraut.space | Hackspace in Jena | gathers
dezentrale | dezentrale.space | Hackspace in Leipzig | gathers
Turmlabor | turmlabor.de | Hackerspace in Dresden | gathers
C3D2 | c3d2.de | The Chaos Computer Club in Dresden | gathers
Chaospott | chaospott.de | The Chaos Computer Club in Essen | gathers
Garoa Hacker Clube | garoa.net.br | Hackerspace in São Paulo | gathers
C3L | c3l.lu | The Chaos Computer Club in Luxembourg | gathers
Vancouver Hack Space | vanhack.ca | A volunteer-run workshop in Vancouver | gathers
Protospace | protospace.ca | Calgary's non-profit makerspace | gathers
SkullSpace | www.skullspace.ca | Hackerspace in Winnipeg | gathers
Foulab | foulab.org | Hackerspace in Montreal | gathers
MakeHaven | www.makehaven.org | Community makerspace in New Haven | gathers
Artisans Asylum | artisansasylum.com | A large makerspace in Boston | gathers
Quelab | www.quelab.net | Hackerspace in Albuquerque | gathers
LVL1 | www.lvl1.org | Hackerspace in Louisville | gathers
HackPGH | www.hackpittsburgh.org | Volunteer-run makerspace in Pittsburgh | gathers
HSBNE | hsbne.org | Hackerspace in Brisbane | gathers
Hackspace Manchester | hacman.org.uk | Hackspace in Manchester | gathers
So Make It | www.somakeit.org.uk | Makerspace in Southampton | gathers
rLab | rlab.org.uk | Hackspace in Reading | gathers
Leeds Hackspace | www.leedshackspace.org.uk | Hackspace in Leeds | gathers
South London Makerspace | southlondonmakerspace.org | Makerspace in south London | gathers
Edinburgh Hacklab | edinburghhacklab.com | Hackerspace in Edinburgh | gathers
KO-LAB | ko-lab.space | A hackerspace in Belgium | gathers
Le BIB | www.lebib.org | Hackerspace in Montpellier | gathers
TyFab | tyfab.fr | A digital workshop in Brest | gathers
Maison du Libre | www.mdl29.net | A home for free software people in Brest | gathers
Hacklabbo | hacklabbo.indivia.net | Hacklab in Bologna | gathers
Verde Binario | www.verdebinario.org | An Italian group giving old computers new lives | gathers
Reaktor23 | reaktor23.org | Hackerspace in Austria | gathers
Hackstub | hackstub.eu | Hackerspace in Strasbourg | gathers
OpenLab Augsburg | openlab-augsburg.de | Hackerspace in Augsburg | gathers
Fuz | fuz.re | Hackerspace in Paris | gathers
Mz* Baltazar’s Lab | www.mzbaltazarslaboratory.org | Feminist space for hackers and others in Vienna | gathers
Chaos Computer Club Wien | c3w.at | The Chaos Computer Club in Vienna | gathers
CCC-CH | www.ccc-ch.ch | The Chaos Computer Club in Switzerland | gathers
Ljudmila | ljudmila.org | Digital culture lab in Ljubljana | gathers
CHT hackbase | totalism.org | A hackbase that tries out ways of living and working | gathers`);
V(7, 'Hacker camps', 'open', ['How do you power a field?', 'Ten thousand metres of cable', 'Things we would never do again', 'Camp stories after midnight'], `
Electromagnetic Field | emfcamp.org | British camp for the curious | gathers
BornHack | bornhack.dk | Danish hacker camp | gathers
WHY2025 | why2025.org | Dutch hacker camp in 2025 | gathers
Fri3d Camp | fri3d.be | Belgian family-friendly hacker camp | gathers
Milliways | milliways.info | Hacker camp village and kitchen | gathers
HOPE | hope.net | Hackers On Planet Earth | gathers
DWeb Camp | dwebcamp.org | A camp for the decentralised web | trees | gathers
BalCCon | balccon.org | Hacker congress in Novi Sad | gathers
HaxoGreen | www.haxogreen.lu | Summer camp in Luxembourg | trees | gathers
ToorCamp | toorcamp.org | Hacker camp in the American north-west | trees | gathers
DEF CON | defcon.org | The largest hacker conference | gathers
MRMCD | mrmcd.net | A yearly hacker gathering from the Rhine-Main region | gathers
Datenspuren | datenspuren.de | A privacy and hacker conference in Dresden | gathers
BSides Prague | www.bsidesprg.cz | A community security conference | gathers
Camp++ | camp.hsbp.org | A hacker camp by the Budapest hackerspace | gathers
PIFcamp | pif.camp | Slovene summer hack camp | trees | gathers
Critical Decentralisation Cluster | decentral.community | A cluster of decentralisation groups at the Chaos congress | gathers
Hackover | hackover.de | A small hacker event in Hannover | gathers
leHACK | lehack.org | A hacker convention in Paris | gathers
Pass the SALT | www.pass-the-salt.org | Security and free software, in Lille | gathers
hack.lu | hack.lu | An open convention about security and society in Luxembourg | gathers
Disobey | disobey.fi | A Nordic security event in Helsinki | gathers
SEC-T | www.sec-t.org | A community security conference in Stockholm | gathers
NorthSec | nsec.io | A security festival in Montreal | gathers
Hack && Tell | hackandtell.org | Evenings where people show what they have made | gathers`);
V(7, 'Making things', 'power', ['Graft an apple tree', 'Sharpen your knives here', 'Benches, because there are never enough', 'Biology on a kitchen table'], `
Fab Foundation | fabfoundation.org | Global network of fab labs
Hackteria | hackteria.org | Open source biology and art | trees
Hubs Network | hubsnetwork.org | Connects real-world shared spaces
FabLab Brno | www.fablabbrno.cz | A public digital workshop | gathers
Happylab | www.happylab.at | Makerspace in Vienna | gathers
Vulca | vulca.eu | A network of travelling makers | gathers
Distributed Design | distributeddesign.eu | Designs that travel, objects that don't
Maker Faire | makerfaire.com | Show what you made | gathers
DIYbio | diybio.org | Biology outside the institution | gathers
Open Insulin | openinsulin.org | Insulin a community can make
Waag Futurelab | waag.org | Open labs for technology and society
Fab City | fab.city | Cities that want to make what they use
Habibi.Works | habibi.works | Open workshops with refugees in northern Greece | gathers
Tzoumakers | tzoumakers.gr | Village workshop for farmers in the Greek mountains | gathers
Buinho | buinho.pt | Makerspace and residency in a village in Alentejo | gathers
Rural Hackers | ruralhackers.com | Technology, art and village life in Galicia | gathers
Fab Lab Barcelona | fablabbcn.org | A digital workshop and school in Barcelona | gathers
Edinburgh Tool Library | www.edinburghtoollibrary.org.uk | Borrow tools, share skills | gathers
Toronto Tool Library | torontotoollibrary.com | Borrow tools instead of buying them | gathers
DingFabrik | www.dingfabrik.de | A fab lab in Cologne | gathers
Offene Werkstätten | offene-werkstaetten.org | A network of open workshops in Germany | gathers
The Remakery | www.remakery.org | A co-operative workshop in south London | gathers
Maker Faire Česko | makerfaire.cz | Festivals of makers and inventors in Czechia | gathers
FabLab München | www.fablab-muenchen.de | An open workshop in Munich | gathers
PrusaLab | prusalab.cz | A prototyping workshop in Prague | gathers
Fablab Slovensko | fablab.sk | Open workshops in Slovakia | gathers`);
V(7, 'Art that misbehaves', 'open', ['A prank with consequences', 'Art nobody asked permission for', 'Paint it before it gets dark', 'Strange projects, show and tell'], `
Ztohoven | ztohoven.com | Czech guerrilla art group | gathers
Cross Club | crossclub.cz | Prague club built from scrap metal | gathers
Dyne.org | dyne.org | Free software foundry for artists and citizens
Furtherfield | furtherfield.org | Art, technology and social change in London
transmediale | transmediale.de | Berlin festival for digital culture | gathers
Art Meets Radical Openness | radical-openness.org | Linz festival for hacktivism and open culture | gathers
mur.at | mur.at | Net art community in Graz | gathers
monochrom | monochrom.at | Art, technology and mischief from Vienna | gathers
Ars Electronica | ars.electronica.art | Art and technology festival in Linz | gathers
MeetFactory | www.meetfactory.cz | A contemporary art centre in Prague | gathers
Petrohradská kolektiv | www.petrohradskakolektiv.com | Studios and events in Prague | gathers
Kampus Hybernská | www.kampushybernska.cz | A shared courtyard for art and ideas in Prague | gathers
DEPO2015 | www.depo2015.cz | A creative zone in an old Plzeň bus depot | gathers
Klub Mama | mi2.hr | A net culture club in Zagreb | gathers
Aksioma | aksioma.org | New media art in Ljubljana
RIAT | riat.at | Research in open source, privacy and art in Vienna
V2_ | v2.nl | Lab for unstable media in Rotterdam
Varia | varia.zone | Everyday technology, collectively, in Rotterdam | gathers
Constant | constantvzw.org | Art, media and feminism in Brussels | gathers
Institute of Network Cultures | networkcultures.org | Critical internet research in Amsterdam
Pixelache | pixelache.ac | Experimental art and activism in Helsinki | gathers
DISNOVATION.ORG | disnovation.org | Art that questions innovation
Rhizome | rhizome.org | Digital art and its preservation
Eyebeam | eyebeam.org | Supports artists who work with technology
The Yes Men | theyesmen.org | Pranks with consequences
Piksel | piksel.no | A Bergen festival for art and free technology | gathers
KONTEJNER | kontejner.org | Art, science and technology in Zagreb | gathers
ufaFabrik | www.ufafabrik.de | A cultural village in an old Berlin film works | gathers
Trans Europe Halles | teh.net | A network of grassroots cultural centres | gathers
dorkbot | dorkbot.org | People doing strange things with electricity | gathers
Hackers & Designers | hackersanddesigners.nl | Workshops between technology, design and art | gathers
NØ School Nevers | noschoolnevers.com | A summer school for artists, hackers and activists in Burgundy | gathers
Vašulka Kitchen Brno | vasulkakitchen.org | Archive and lab for video art and new media | gathers
Critical Engineering Working Group | criticalengineering.org | Artists and engineers who question the machines we depend on
Bioart Society | bioartsociety.fi | Art and living matter, from Helsinki | gathers
Kersnikova | kersnikova.org | A home for art, science and technology in Ljubljana | gathers
Medialab-Matadero | www.medialab-matadero.es | A place for collective experiments in Madrid | gathers
Punctum | punctum.cz | A community space in Prague’s Žižkov | gathers
Lunchmeat | www.lunchmeatfestival.cz | A Prague festival of electronic music and new media art | gathers`);
V(7, 'Live code and demoscene', 'open', ['Dance to somebody typing', '64 kilobytes and a lot of coffee', 'Accordion versus laptop', 'Bring something that makes noise'], `
TOPLAP | toplap.org | Home of live coding | gathers
Algorave | algorave.com | Parties with live-coded music | gathers
SuperCollider | supercollider.github.io | Sound synthesis and algorithmic music | product
Revision | revision-party.net | World’s big demoscene party | gathers
TidalCycles | tidalcycles.org | Patterns, typed live | product
Strudel | strudel.cc | Live-code music in a browser | product
Hydra | hydra.ojack.xyz | Live-code visuals in a browser | product
Sonic Pi | sonic-pi.net | Music made by writing code | product
Pure Data | puredata.info | Visual programming for sound | product
Ardour | ardour.org | An open recording studio | product
Processing Foundation | processingfoundation.org | Code for artists
scene.org | scene.org | An archive of the demoscene
pouët.net | www.pouet.net | Where the demoscene talks
Assembly | assembly.party | Finnish demoscene and gaming festival | gathers
Lovebyte | lovebyte.party | A party for the very smallest programs | gathers
Evoke | www.evoke.eu | A demoparty in Cologne | gathers
Deadline | demoparty.berlin | A demoparty in Berlin | gathers
Xenium | xenium.rocks | A demoparty in Łódź | gathers
International Conference on Live Coding | iclc.toplap.org | Where live coders meet | gathers
Nordlicht | nordlicht.demoparty.info | A demoparty in Bremen | gathers
Mountainbytes | www.mountainbytes.ch | A demoparty in Switzerland | gathers
Outline | www.outlinedemoparty.nl | A demoparty in the Netherlands | gathers
Silly Venture | www.sillyventure.eu | An Atari demoparty in Poland | gathers
FOReVER | forever.zeroteam.sk | A retro computer party in Slovakia | gathers
Flashparty | flashparty.rebelion.digital | A demoscene event in Argentina | gathers
Bastl Instruments | bastl-instruments.com | Electronic instruments made in Brno | product`);
V(7, 'Festivals that build themselves', 'open', ['No spectators: what does that take?', 'Leave no trace, in practice', 'Who built this, and who takes it down?', 'When a party becomes a town'], `
Kiez Burn | www.kiezburn.org | A co-created event near Berlin | gathers
Nowhere | www.goingnowhere.org | A participant-built event in the Spanish desert | gathers
Fusion | www.fusion-festival.de | A non-commercial festival in Germany | gathers
Boom Festival | www.boomfestival.org | Psychedelic culture and ecology in Portugal | trees | gathers
Mars College | mars.college | An off-grid college in the desert | gathers
Vibecamp | vibe.camp | A festival for friendly nerds | gathers
The Borderland | www.theborderland.se | A participant-built gathering from Sweden | gathers
Blazing Swan | blazingswan.com.au | Western Australia's regional burn | gathers
Burning Nest | burningnest.co.uk | A participant-built burn in Britain | gathers
Kiwiburn | kiwiburn.com | New Zealand's regional burn | gathers
Midburn | www.midburn.org | A participant-built city in the desert, in Israel | gathers
Lakes of Fire | lakesoffire.org | A regional burn in the American Midwest | gathers
Apogaea | www.apogaea.com | Colorado's regional burn | gathers`);

// ---- 8 Open AI
V(8, 'Open AI models', 'road', ['What should we never hand over to a machine?', 'Models small enough to understand', 'What is in the data?', 'Open weights, open data, or both?'], `
EleutherAI | eleuther.ai | Non-profit, open AI research
LAION | laion.ai | Open datasets and models
Nous Research | nousresearch.com | Open AI training and research
Hugging Face | huggingface.co | Shared home for open models | product
Ai2 | allenai.org | Truly open AI research
Marin | marin.community | Building models in the open
Swiss AI | www.swiss-ai.org | Open models from Swiss universities
Masakhane | www.masakhane.io | African languages, by Africans`);
V(8, 'AI on your own computer', 'power', ['Running a model on a laptop in a forest', 'Who does your assistant work for?', 'How small can it get and still help?', 'Bring a machine, leave with a model'], `
ggml | ggml.ai | AI on ordinary hardware | product
Ollama | ollama.com | Run open models locally | product
LocalAI | localai.io | Your own AI on your own hardware
EXO Labs | exolabs.net | Run big models on the computers you have | product
Jan | www.jan.ai | An open assistant on your own computer | product
Open WebUI | openwebui.com | A self-hosted home for models | product
vLLM | vllm.ai | Runs open models fast | product
ComfyUI | comfy.org | Open tools for making images | product`);
V(8, 'Training models together', 'road', ['A thousand small computers instead of one big one', 'Learning from data nobody has to hand over', 'Who owns a model that everybody trained?'], `
Petals | petals.dev | Run large models together, torrent-style | product
AI Horde | aihorde.net | Volunteers sharing their computers for AI
Prime Intellect | primeintellect.ai | Training open models together | product
Flower | flower.ai | Training models across many devices | product
OpenMined | openmined.org | Learning from data without seeing it`);
V(8, 'Who AI should serve', 'quiet', ['Should we stop?', 'AI as a public good', 'Who gets hurt first?', 'What a machine can’t decide for you'], `
PauseAI | pauseai.info | Campaign to pause frontier AI
Public AI Network | publicai.network | AI as public infrastructure
DAIR Institute | dair-institute.org | AI research rooted in communities | quiet
ACS Research | acsresearch.org | Alignment of complex systems, from Prague | quiet
LessWrong | www.lesswrong.com | A community about thinking clearly | quiet | gathers
Efektivní altruismus Česko | www.efektivni-altruismus.cz | Doing good, carefully | quiet | gathers
Deep Learning Indaba | deeplearningindaba.com | The gathering of African machine learning | gathers
Khipu | khipu.ai | Latin American meeting on artificial intelligence | gathers
EEML | www.eeml.eu | Eastern European machine learning summer school | gathers`);

// ---- 9 Outside the list
V(9, 'Open science', 'quiet', ['An experiment you can repeat tonight', 'Research without a university', 'How long do you want to live?', 'Papers nobody could publish'], `
Foresight Institute | foresight.org | Supports ambitious, long-term science
VitaDAO | vitadao.com | Community funding longevity research
ResearchHub | researchhub.com | Open science discussion and funding | product
Center for Open Science | www.cos.io | Makes research open and repeatable
Institute for Replication | www.i4replication.org | Repeats studies to see if they hold
Octopus | www.octopus.ac | A new way to publish research | product
Molecule | molecule.xyz | Community funding for science | product
ValleyDAO | www.valleydao.bio | Funds synthetic biology
OpenFlexure | openflexure.org | A microscope you can print | product
Gathering for Open Science Hardware | openhardware.science | Open tools for every lab | gathers
OpenWorm | openworm.org | A worm, simulated together
iGEM | www.igem.org | Student synthetic biology | gathers
BioCurious | biocurious.org | Community biology lab in Silicon Valley | gathers
Genspace | www.genspace.org | A community biology lab in New York | gathers
Counter Culture Labs | www.counterculturelabs.org | A community biology lab in Oakland | gathers
Living Knowledge | www.livingknowledge.org | A network of science shops that do research with communities | gathers
Biotehna | biotehna.org | Art and research with living systems in Ljubljana | gathers
Biologigaragen | biologigaragen.org | A community biology lab in Copenhagen | gathers`);
})();
