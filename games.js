// Everything on the page that changes lives here: links, how far each game is, and the words in English and Portuguese.
// To change a link, change it once in LINKS. To move a game on, change its "status" to one of the names in STATUS.
const LINKS = {
  studio: 'https://github.com/maningue-nice-studios',
  tofo: { play: 'https://nlauchande.github.io/giants-of-tofo/', code: 'https://github.com/nlauchande/giants-of-tofo' },
  // A game marked 'soon' can be played but may not be online yet, and one marked 'build' is still being made. The page looks at its "play" address by itself,
  // and shows the Play button as soon as the game is there.
  giants: { play: 'https://maningue-nice-studios.github.io/giants-of-mozambique/', code: 'https://github.com/maningue-nice-studios/giants-of-mozambique' },
  ponto: { play: 'https://maningue-nice-studios.github.io/ponto-final/', code: 'https://github.com/maningue-nice-studios/ponto-final' },
  tchova: { play: 'https://maningue-nice-studios.github.io/tchova-xita-duma-race/', code: 'https://github.com/maningue-nice-studios/tchova-xita-duma-race' },
  corvo: { play: 'https://maningue-nice-studios.github.io/crow-game/', code: 'https://github.com/maningue-nice-studios/crow-game' },
  rolamentos: { play: 'https://maningue-nice-studios.github.io/rolamentos/', code: 'https://github.com/maningue-nice-studios/rolamentos' },
  cape: 'https://github.com/karischoonbee/overstrand_photography_sim',
  kari: 'https://github.com/karischoonbee',
  mabamba: 'https://github.com/soldierinwhite/mabamba',
};

const STATUS = {
  play:    { en: 'Ready to play',   pt: 'Já podes jogar' },
  soon:    { en: 'Online soon',     pt: 'Online em breve' },
  build:   { en: 'Being built now', pt: 'Em construção' },
  idea:    { en: 'Still an idea',   pt: 'Ainda é uma ideia' },
  planned: { en: 'Planned',         pt: 'Planeado' },
};

const STREET = [
  { id: 'ponto', art: 'ponto-final.svg', edge: 'edge-sea.svg', status: 'play', name: 'Ponto Final',
    alt: { en: 'A cobrador runs back to his chapa with bread and bagias in his hand, because the light has turned green.', pt: 'Um cobrador corre para a chapa com pão com bagia na mão, porque o sinal ficou verde.' },
    text: { en: 'You’re the cobrador. The light is red, the pão com bagia is hot, and your chapa won’t wait. Run!', pt: 'És o cobrador. O sinal está vermelho, o pão com bagia está quente e a chapa não espera. Corre!' } },
  { id: 'tchova', art: 'tchova.svg', edge: 'edge-leaf.svg', status: 'play', name: 'Tchova Xita Duma Race!!',
    alt: { en: 'A coconut seller pushes a full handcart so fast that coconuts fly off.', pt: 'Um vendedor de cocos empurra uma tchova tão depressa que os cocos voam.' },
    text: { en: 'Push a cart piled high with coconuts between the cars. Go fast, but don’t lose your load.', pt: 'Empurra uma tchova cheia de cocos pelo meio dos carros. Vai depressa, mas não percas a carga.' } },
  { id: 'corvo', art: 'corvo.svg', edge: 'edge-pink.svg', status: 'play', name: { en: 'The crow game', pt: 'O jogo dos corvos' },
    alt: { en: 'A runner with a crow on their head carries a rubbish bag along the beach while more crows fly in.', pt: 'Alguém corre pela praia com um corvo na cabeça e um saco de lixo na mão, e chegam mais corvos.' },
    text: { en: 'On Avenida Marginal, the crows want your head for a nest. Clean the beach and they’ll leave you alone. Its name for now is “Corre, Corvo!”', pt: 'Na Avenida Marginal, os corvos querem fazer ninho na tua cabeça. Limpa a praia e eles deixam-te em paz. Por agora chama-se “Corre, Corvo!”' } },
  { id: 'rolamentos', art: 'rolamentos.svg', edge: 'edge-dia.svg', status: 'play', name: 'Rolamentos',
    alt: { en: 'A child races down a steep pavement on a plank with ball bearings for wheels, throwing sparks, while a mama jumps aside from her tomato stall.', pt: 'Uma criança desce um passeio inclinado numa tábua com rolamentos no lugar das rodas, a fazer faíscas, e uma mamã salta para o lado, junto à sua banca de tomate.' },
    text: { en: 'A plank, four old ball bearings and a steep pavement full of people selling things. Hold on tight!', pt: 'Uma tábua, quatro rolamentos velhos e um passeio a descer, cheio de gente a vender. Agarra-te bem!' } },
];

// Flights inside Giants of Mozambique. "place" is the flight's name in that game, so Play opens it directly.
// A flight marked 'build' gets its Play button by itself once the game online has it.
const FLIGHTS = [
  { place: 'vilankulo', art: 'vilankulo.svg', status: 'play', name: 'Vilankulo', animal: { en: 'Look for the dugong', pt: 'Procura o dugongo' } },
  { place: 'inhaca', art: 'inhaca.svg', status: 'play', name: { en: 'Maputo to Inhaca', pt: 'De Maputo à Inhaca' }, animal: { en: 'Look for the elephants', pt: 'Procura os elefantes' } },
  { place: 'bilene', art: 'bilene.svg', status: 'play', name: 'Bilene', animal: { en: 'Look for the leatherback turtle', pt: 'Procura a tartaruga-de-couro' } },
];

const TEAM = [
  { name: 'Natu', art: 'natu.svg', role: { en: 'Manager of the Team', pt: 'Gestor da equipa' } },
  { name: 'Vivianne', art: 'vivianne.svg', role: { en: 'Game Designer Lead', pt: 'Líder de design de jogos' } },
  { name: 'Carlos', art: 'carlos.svg', role: { en: 'Test Lead', pt: 'Líder de testes' } },
];

// What the cobrador shouts when you press the chapa.
const SHOUTS = ['Costa do Sol! Costa do Sol!', 'Já vamos sair!', 'Há lugar, há lugar!', 'Maningue nice!'];

// The other flights inside Giants of Mozambique, from north to south. "place" is the flight's name in that game, as in FLIGHTS.
// To announce a flight that isn't ready, leave out "place" and give "match", a pattern for the name it will have there, such as match: /quelimane/.
// It says Planned until the game online has a flight that fits, and then gets its Play button by itself.
const MORE_FLIGHTS = [
  { match: /niassa|mecula|lugenda/, name: { en: 'Niassa Reserve', pt: 'Reserva do Niassa' } },
  { match: /^ibo|quirimba/, name: { en: 'Ibo and the Quirimbas', pt: 'Ibo e as Quirimbas' } },
  { place: 'pemba', name: { en: 'Wimbe to Murrébuè', pt: 'Do Wimbe a Murrébuè' }, find: { en: 'Look for the kites', pt: 'Procura os kites' } },
  { place: 'nacala', name: { en: 'Nacala to Ilha de Moçambique', pt: 'De Nacala à Ilha de Moçambique' }, find: { en: 'Look for the old fort', pt: 'Procura a velha fortaleza' } },
  { place: 'chocas', name: 'Chocas Mar', find: { en: 'Look for the dhows', pt: 'Procura os daus' } },
  { match: /guru|namuli|zambezia/, name: { en: 'Gurúè and Monte Namuli', pt: 'Gurúè e o Monte Namuli' } },
  { match: /ca[hb]ora|bassa|songo|tete/, name: 'Cahora Bassa' },
  { place: 'gorongosa', name: 'Gorongosa', find: { en: 'Look for the lions', pt: 'Procura os leões' } },
  { match: /chimanimani|binga|manica/, name: 'Chimanimani' },
  { place: 'pomene', name: { en: 'Massinga to Pomene', pt: 'De Massinga a Pomene' }, find: { en: 'Look for the manta ray', pt: 'Procura a manta' } },
  { place: 'inharrime', name: { en: 'Inharrime lagoons', pt: 'Lagoas de Inharrime' }, find: { en: 'Listen for the timbila', pt: 'Escuta a timbila' } },
  { place: 'chidenguele', name: { en: 'Xai-Xai to Chidenguele', pt: 'De Xai-Xai a Chidenguele' }, find: { en: 'Look for the hippos', pt: 'Procura os hipopótamos' } },
  { place: 'macaneta', name: { en: 'Macaneta to Calanga', pt: 'Da Macaneta a Calanga' }, find: { en: 'Look for the pelicans', pt: 'Procura os pelicanos' } },
  { place: 'ouro', name: { en: 'Ponta do Ouro to Santa Maria', pt: 'Da Ponta do Ouro a Santa Maria' }, find: { en: 'Look for the dolphins', pt: 'Procura os golfinhos' } },
];

// The rest of the words. Each key matches a data-t or data-h in index.html.
const WORDS = {
  en: {
    navGames: 'Games', navTeam: 'Team', navThanks: 'Thanks',
    lead: 'We make games set in real places in Mozambique.', play: 'Play Giants of Tofo', tapHint: 'Press the chapa. Then press the sun.',
    giants: 'Giants of Mozambique', giantsText: 'Fly low over Mozambique with a long lens and find the giants who live there.',
    tofoText: 'Tia Celeste flies the plane and you work the camera. Find the whale shark first, then dolphins, flamingos and horses on the beach. There are 23 things to photograph.', playNow: 'Play', code: 'On GitHub',
    kari: 'Built on <a data-l="cape">Cape of Good Shots</a> by <a data-l="kari">karischoonbee</a>, which grew from <a data-l="mabamba">Mabamba</a> by soldierinwhite. Play those too!',
    next: 'More flights', north: 'Even more flights, from north to south', street: 'Maputo street games', streetText: 'Quick, funny runs through the city.',
    team: 'Who makes them', teamText: 'Maningue Nice Studios is our household game studio.', thanks: 'Thank you, Kari', thanksText: 'Our first game exists because Kari shared Cape of Good Shots with everyone. We shared ours too, so anyone can learn from it.',
    all: 'Our studio on GitHub', maningue: '“Maningue nice” is what you say in Mozambique when something is very, very nice.',
  },
  pt: {
    navGames: 'Jogos', navTeam: 'Equipa', navThanks: 'Obrigado',
    lead: 'Jogos que se passam em lugares reais de Moçambique.', play: 'Jogar Giants of Tofo', tapHint: 'Carrega na chapa. Depois carrega no sol.',
    giants: 'Giants of Mozambique', giantsText: 'Voa baixinho sobre Moçambique com uma grande lente e encontra os gigantes que lá vivem.',
    tofoText: 'A Tia Celeste pilota o avião e tu tratas da câmara. Encontra primeiro o tubarão-baleia, depois golfinhos, flamingos e cavalos na praia. Há 23 coisas para fotografar.', playNow: 'Jogar', code: 'No GitHub',
    kari: 'Feito a partir de <a data-l="cape">Cape of Good Shots</a>, de <a data-l="kari">karischoonbee</a>, que nasceu de <a data-l="mabamba">Mabamba</a>, de soldierinwhite. Joga esses também!',
    next: 'Mais voos', north: 'Ainda mais voos, de norte a sul', street: 'Jogos de rua de Maputo', streetText: 'Corridas rápidas e divertidas pela cidade.',
    team: 'Quem os faz', teamText: 'A Maningue Nice Studios é o estúdio de jogos cá de casa.', thanks: 'Obrigado, Kari', thanksText: 'O nosso primeiro jogo existe porque Kari partilhou Cape of Good Shots com toda a gente. Nós também partilhámos o nosso, para que todos possam aprender com ele.',
    all: 'O nosso estúdio no GitHub', maningue: '“Maningue nice” é o que se diz em Moçambique quando uma coisa é mesmo muito boa.',
  },
};
