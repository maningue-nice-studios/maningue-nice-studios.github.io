// Everything on the page that changes lives here: links, how far each game is, and the words in English and Portuguese.
// To change a link, change it once in LINKS. To move a game on, change its "status" to 'play' or one of the names in STATUS.
const LINKS = {
  studio: 'https://github.com/maningue-nice-studios',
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
  // 'play' has no label here: the Play button says it
  soon:    { en: 'Online soon',     pt: 'Online em breve' },
  build:   { en: 'Being built now', pt: 'Em construção' },
  idea:    { en: 'Still an idea',   pt: 'Ainda é uma ideia' },
  planned: { en: 'Planned',         pt: 'Planeado' },
};

// How to play Giants of Mozambique. "touch" shows on phones and tablets, "keys" on computers. The street games have their own "how" below.
const GIANTS_HOW = {
  touch: { en: 'Drag to look around. Press the camera button, then the white button to take a picture.', pt: 'Arrasta o dedo para olhar à volta. Carrega no botão da câmara e depois no botão branco para tirar a fotografia.' },
  keys: { en: 'Move the mouse to look around. Press the space bar to raise the camera, then click to take a picture.', pt: 'Mexe o rato para olhar à volta. Carrega na barra de espaço para levantar a câmara e depois clica para tirar a fotografia.' },
};

const STREET = [
  { id: 'ponto', art: 'ponto-final.svg', edge: 'edge-sea.svg', status: 'play', name: 'Ponto Final',
    alt: { en: 'A cobrador runs back to his chapa with bread and bagias in his hand, because the light has turned green.', pt: 'Um cobrador corre para a chapa com pão com bagia na mão, porque o sinal ficou verde.' },
    text: { en: 'You’re the cobrador. The light is red, the pão com bagia is hot, and your chapa won’t wait. Run!', pt: 'És o cobrador. O sinal está vermelho, o pão com bagia está quente e a chapa não espera. Corre!' },
    how: { touch: { en: 'Drag on the left of the screen to run. Tap on the right to jump.', pt: 'Arrasta o dedo no lado esquerdo do ecrã para correr. Toca no lado direito para saltar.' },
      keys: { en: 'Run with the arrow keys. Jump with the space bar.', pt: 'Corre com as setas do teclado. Salta com a barra de espaço.' } } },
  { id: 'tchova', art: 'tchova.svg', edge: 'edge-leaf.svg', status: 'play', name: 'Tchova Xita Duma Race!!',
    alt: { en: 'A coconut seller pushes a full handcart so fast that coconuts fly off.', pt: 'Um vendedor de cocos empurra uma tchova tão depressa que os cocos voam.' },
    text: { en: 'Push a cart piled high with coconuts between the cars. Go fast, but don’t lose your load.', pt: 'Empurra uma tchova cheia de cocos pelo meio dos carros. Vai depressa, mas não percas a carga.' },
    how: { touch: { en: 'Drag your left thumb to steer. Hold the Tchova! button to push hard.', pt: 'Arrasta o polegar esquerdo para virar. Carrega sem largar no botão Tchova! para empurrar com força.' },
      keys: { en: 'Steer with the left and right arrows. Hold the space bar to push hard.', pt: 'Vira com as setas esquerda e direita. Carrega sem largar na barra de espaço para empurrar com força.' } } },
  { id: 'corvo', art: 'corvo.svg', edge: 'edge-pink.svg', status: 'play', name: { en: 'The crow game', pt: 'O jogo dos corvos' },
    alt: { en: 'A runner with a crow on their head carries a rubbish bag along the beach while more crows fly in.', pt: 'Alguém corre pela praia com um corvo na cabeça e um saco de lixo na mão, e chegam mais corvos.' },
    text: { en: 'On Avenida Marginal, the crows want your head for a nest. Clean the beach and they’ll leave you alone. Its name for now is “Corre, Corvo!”', pt: 'Na Avenida Marginal, os corvos querem fazer ninho na tua cabeça. Limpa a praia e eles deixam-te em paz. Por agora chama-se “Corre, Corvo!”' },
    how: { touch: { en: 'Drag on the left of the screen to run. Press the round button to dodge a crow.', pt: 'Arrasta o dedo no lado esquerdo do ecrã para correr. Carrega no botão redondo para te desviares dos corvos.' },
      keys: { en: 'Run with the arrow keys. Press the space bar to dodge a crow.', pt: 'Corre com as setas do teclado. Carrega na barra de espaço para te desviares dos corvos.' } } },
  { id: 'rolamentos', art: 'rolamentos.svg', edge: 'edge-dia.svg', status: 'play', name: 'Rolamentos',
    alt: { en: 'A child races down a steep pavement on a plank with ball bearings for wheels, throwing sparks, while a mama jumps aside from her tomato stall.', pt: 'Uma criança desce um passeio inclinado numa tábua com rolamentos no lugar das rodas, a fazer faíscas, e uma mamã salta para o lado, junto à sua banca de tomate.' },
    text: { en: 'A plank, four old ball bearings and a steep pavement full of people selling things. Hold on tight!', pt: 'Uma tábua, quatro rolamentos velhos e um passeio a descer, cheio de gente a vender. Agarra-te bem!' },
    how: { touch: { en: 'Drag sideways to steer. Hold the round button to brake.', pt: 'Arrasta o dedo para os lados para virar. Carrega sem largar no botão redondo para travar.' },
      keys: { en: 'Steer with the left and right arrows. Hold the space bar to brake.', pt: 'Vira com as setas esquerda e direita. Carrega sem largar na barra de espaço para travar.' } } },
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
  { place: 'niassa', name: { en: 'Niassa Reserve', pt: 'Reserva do Niassa' }, find: { en: 'Look for the honey hunters', pt: 'Procura os caçadores de mel' } },
  { place: 'lago', name: { en: 'Lake Niassa', pt: 'Lago Niassa' }, find: { en: 'Look for the cichlids and their sand nests', pt: 'Procura os ciclídeos e os ninhos de areia' } },
  { place: 'ibo', name: { en: 'Ibo and the Quirimbas', pt: 'Ibo e as Quirimbas' }, find: { en: 'Look for the star made of stone', pt: 'Procura a estrela de pedra' } },
  { place: 'pemba', name: { en: 'Wimbe to Murrébuè', pt: 'Do Wimbe a Murrébuè' }, find: { en: 'Look for the kites', pt: 'Procura os kites' } },
  { place: 'nacala', name: { en: 'Nacala to Ilha de Moçambique', pt: 'De Nacala à Ilha de Moçambique' }, find: { en: 'Look for the old fort', pt: 'Procura a velha fortaleza' } },
  { place: 'chocas', name: 'Chocas Mar', find: { en: 'Look for the dhows', pt: 'Procura os daus' } },
  { place: 'gurue', name: { en: 'Gurúè and Monte Namuli', pt: 'Gurúè e o Monte Namuli' }, find: { en: 'Look for the tea pickers', pt: 'Procura quem apanha o chá' } },
  { place: 'cahora', name: 'Cahora Bassa', find: { en: 'Look for the great dam', pt: 'Procura a grande barragem' } },
  { place: 'gorongosa', name: 'Gorongosa', find: { en: 'Look for the lions', pt: 'Procura os leões' } },
  { place: 'chimanimani', name: 'Chimanimani', find: { en: 'Look for the people on the summit', pt: 'Procura as pessoas no cimo' } },
  { place: 'pomene', name: { en: 'Massinga to Pomene', pt: 'De Massinga a Pomene' }, find: { en: 'Look for the manta ray', pt: 'Procura a manta' } },
  { place: 'inharrime', name: { en: 'Inharrime lagoons', pt: 'Lagoas de Inharrime' }, find: { en: 'Listen for the timbila', pt: 'Escuta a timbila' } },
  { place: 'chidenguele', name: { en: 'Xai-Xai to Chidenguele', pt: 'De Xai-Xai a Chidenguele' }, find: { en: 'Look for the hippos', pt: 'Procura os hipopótamos' } },
  { place: 'macaneta', name: { en: 'Macaneta to Calanga', pt: 'Da Macaneta a Calanga' }, find: { en: 'Look for the pelicans', pt: 'Procura os pelicanos' } },
  { place: 'ouro', name: { en: 'Ponta do Ouro to Santa Maria', pt: 'Da Ponta do Ouro a Santa Maria' }, find: { en: 'Look for the dolphins', pt: 'Procura os golfinhos' } },
];

// Who takes turns in the big picture at the top, in this order. "id" is a game from STREET or a flight from FLIGHTS or MORE_FLIGHTS.
// The pictures are in tools/draw.mjs. A game brings its own line, and a flight says what to look for.
const TURNS = [
  { id: 'vilankulo' },
  { id: 'ponto', line: { en: 'Run back with the bread before the light turns green. Press the chapa to honk!', pt: 'Volta com o pão antes que o sinal fique verde. Carrega na chapa para buzinar!' } },
  { id: 'gorongosa' },
  { id: 'tchova', line: { en: 'Race your coconuts between the cars.', pt: 'Corre com os teus cocos pelo meio dos carros.' } },
  { id: 'inhaca' },
  { id: 'corvo', line: { en: 'Clean the beach before the crows nest on your head.', pt: 'Limpa a praia antes que os corvos façam ninho na tua cabeça.' } },
  { id: 'bilene' },
  { id: 'rolamentos', line: { en: 'Race down a busy pavement on four old ball bearings.', pt: 'Desce um passeio cheio de gente em quatro rolamentos velhos.' } },
];

// The rest of the words. Each key matches a data-t or data-h in index.html.
const WORDS = {
  en: {
    navGames: 'Games', navTeam: 'Team', navThanks: 'Thanks',
    lead: 'We make games set in real places in Mozambique.', inGiants: 'in Giants of Mozambique', turns: 'Choose what the big picture shows', stop: 'Stop the pictures', start: 'Start the pictures',
    giants: 'Giants of Mozambique', giantsText: 'Fly low over Mozambique with a long lens and find the giants who live there, on a phone or a computer.',
    giantsTell: 'Tia Celeste flies the plane and you work the camera. Take off over islands, rivers, mountains and wild bush, from the Niassa Reserve to Ponta do Ouro.', playNow: 'Play', code: 'On GitHub',
    kari: 'Built on <a data-l="cape">Cape of Good Shots</a> by <a data-l="kari">karischoonbee</a>, which grew from <a data-l="mabamba">Mabamba</a> by soldierinwhite. Play those too!',
    next: 'Pick a flight', north: 'More flights, from north to south', street: 'Maputo street games', streetText: 'Quick, funny runs through the city, on a phone or a computer.', how: 'How to play:',
    team: 'Who makes them', teamText: 'Maningue Nice Studios is our household game studio.', thanks: 'Thank you, Kari', thanksText: 'Our first game exists because Kari shared Cape of Good Shots with everyone. We shared ours too, so anyone can learn from it.',
    all: 'Our studio on GitHub', maningue: '“Maningue nice” is what you say in Mozambique when something is very, very nice.',
  },
  pt: {
    navGames: 'Jogos', navTeam: 'Equipa', navThanks: 'Obrigado',
    lead: 'Jogos que se passam em lugares reais de Moçambique.', inGiants: 'em Giants of Mozambique', turns: 'Escolhe o que a imagem grande mostra', stop: 'Parar as imagens', start: 'Pôr as imagens a andar',
    giants: 'Giants of Mozambique', giantsText: 'Voa baixinho sobre Moçambique com uma grande lente e encontra os gigantes que lá vivem, no telemóvel ou no computador.',
    giantsTell: 'A Tia Celeste pilota o avião e tu tratas da câmara. Descola sobre ilhas, rios, montanhas e mato, da Reserva do Niassa à Ponta do Ouro.', playNow: 'Jogar', code: 'No GitHub',
    kari: 'Feito a partir de <a data-l="cape">Cape of Good Shots</a>, de <a data-l="kari">karischoonbee</a>, que nasceu de <a data-l="mabamba">Mabamba</a>, de soldierinwhite. Joga esses também!',
    next: 'Escolhe um voo', north: 'Mais voos, de norte a sul', street: 'Jogos de rua de Maputo', streetText: 'Corridas rápidas e divertidas pela cidade, no telemóvel ou no computador.', how: 'Como se joga:',
    team: 'Quem os faz', teamText: 'A Maningue Nice Studios é o estúdio de jogos cá de casa.', thanks: 'Obrigado, Kari', thanksText: 'O nosso primeiro jogo existe porque Kari partilhou Cape of Good Shots com toda a gente. Nós também partilhámos o nosso, para que todos possam aprender com ele.',
    all: 'O nosso estúdio no GitHub', maningue: '“Maningue nice” é o que se diz em Moçambique quando uma coisa é mesmo muito boa.',
  },
};
