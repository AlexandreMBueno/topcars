const vehicles = {
  compass: {
    brand: 'JEEP', title: 'Compass Limited', shortTitle: 'Compass Limited',
    variant: '2.0 TD350 Turbo Diesel 4x4 • Automático', image: 'assets/jeep-compass-2022.jpg',
    alt: 'Jeep Compass Limited 2022 prata', tag: 'Super oferta', price: 'R$ 149.990',
    monthly: 'R$ 2.384/mês', year: '2022/2022', km: '48.120 km', fuel: 'Diesel',
    transmission: 'Automático', body: 'SUV', color: 'Prata', engine: '2.0 Turbo',
    plate: 'Final 7', city: 'São Paulo, SP',
    description: 'Um SUV completo para quem quer conforto, força e segurança. Esta unidade combina motor turbo diesel, tração 4x4 e acabamento Limited, com histórico verificado e excelente estado de conservação.',
    items: ['Ar-condicionado digital dual zone','Bancos em couro','Central multimídia','Câmera de ré','Piloto automático adaptativo','Tração 4x4','Chave presencial','Faróis em LED','Sensor de estacionamento','Alerta de colisão','Android Auto e Apple CarPlay','Rodas de liga leve']
  },
  tcross: {
    brand: 'VOLKSWAGEN', title: 'T-Cross Highline', shortTitle: 'T-Cross Highline',
    variant: '1.4 250 TSI Total Flex • Automático', image: 'assets/volkswagen-t-cross-2023.jpg',
    alt: 'Volkswagen T-Cross Highline 2023 preto', tag: 'Baixa km', price: 'R$ 137.890',
    monthly: 'R$ 2.191/mês', year: '2023/2023', km: '21.640 km', fuel: 'Flex',
    transmission: 'Automático', body: 'SUV', color: 'Preto', engine: '1.4 Turbo',
    plate: 'Final 3', city: 'São Paulo, SP',
    description: 'Versão Highline com baixa quilometragem, desempenho ágil e ótimo espaço interno. O T-Cross entrega tecnologia, economia e posição elevada de dirigir para a rotina urbana e viagens.',
    items: ['Ar-condicionado digital','Bancos em couro','Painel digital','Central multimídia','Câmera de ré','Piloto automático adaptativo','Chave presencial','Faróis em LED','Sensor dianteiro e traseiro','Frenagem automática','Android Auto e Apple CarPlay','Rodas de liga leve']
  },
  corolla: {
    brand: 'TOYOTA', title: 'Corolla Altis Hybrid', shortTitle: 'Corolla Altis Hybrid',
    variant: '1.8 VVT-i Hybrid Flex • Automático', image: 'assets/toyota-corolla-hybrid-2021.jpg',
    alt: 'Toyota Corolla Altis Hybrid 2021 branco', tag: 'Híbrido', price: 'R$ 146.490',
    monthly: 'R$ 2.328/mês', year: '2021/2022', km: '38.900 km', fuel: 'Híbrido',
    transmission: 'Automático CVT', body: 'Sedã', color: 'Branco', engine: '1.8 Hybrid',
    plate: 'Final 5', city: 'São Paulo, SP',
    description: 'Conforto de sedã com a eficiência do conjunto híbrido Toyota. Silencioso, econômico e muito bem equipado, este Corolla Altis é ideal para quem busca uma compra racional sem abrir mão de sofisticação.',
    items: ['Ar-condicionado digital','Bancos em couro','Banco elétrico','Central multimídia','Câmera de ré','Piloto automático adaptativo','Partida por botão','Faróis em LED','Sensores de estacionamento','Alerta de faixa','Android Auto e Apple CarPlay','Sete airbags']
  },
  toro: {
    brand: 'FIAT', title: 'Toro Volcano', shortTitle: 'Toro Volcano',
    variant: '2.0 Turbo Diesel 4x4 • Automático', image: 'assets/fiat-toro-volcano-2022.jpg',
    alt: 'Fiat Toro Volcano 2022 branca', tag: 'Preço justo', price: 'R$ 142.900',
    monthly: 'R$ 2.271/mês', year: '2022/2022', km: '54.300 km', fuel: 'Diesel',
    transmission: 'Automático', body: 'Picape', color: 'Branco', engine: '2.0 Turbo',
    plate: 'Final 9', city: 'São Paulo, SP',
    description: 'A versatilidade de uma picape com conforto de SUV. A Toro Volcano oferece motor diesel, tração 4x4 e uma cabine refinada para encarar tanto o trabalho quanto as viagens de fim de semana.',
    items: ['Ar-condicionado digital dual zone','Bancos em couro','Central multimídia vertical','Câmera de ré','Controle de descida','Tração 4x4','Chave presencial','Faróis em LED','Sensor de estacionamento','Protetor de caçamba','Android Auto e Apple CarPlay','Rodas de liga leve']
  }
};

const params = new URLSearchParams(window.location.search);
const id = vehicles[params.get('id')] ? params.get('id') : 'compass';
const car = vehicles[id];
const fields = document.querySelectorAll('[data-field]');
fields.forEach((element) => {
  const key = element.dataset.field;
  if (car[key]) element.textContent = car[key];
});
document.querySelectorAll('[data-car-image]').forEach((image) => {
  image.src = car.image;
  image.alt = car.alt;
});
document.title = car.title + ' | TopCars';

const facts = [
  ['◷','Ano',car.year], ['⌁','Quilometragem',car.km], ['◈','Combustível',car.fuel],
  ['↯','Câmbio',car.transmission], ['◇','Carroceria',car.body], ['●','Cor',car.color],
  ['⚙','Motor',car.engine], ['#','Placa',car.plate]
];
document.querySelector('#facts-grid').innerHTML = facts.map((fact) =>
  '<div class="fact"><span class="fact-icon">' + fact[0] + '</span><span><small>' + fact[1] + '</small><strong>' + fact[2] + '</strong></span></div>'
).join('');

document.querySelector('#feature-list').innerHTML = car.items.map((item) => '<li>' + item + '</li>').join('');

const others = Object.entries(vehicles).filter((entry) => entry[0] !== id).slice(0,3);
document.querySelector('#similar-grid').innerHTML = others.map((entry) => {
  const key = entry[0], item = entry[1];
  return '<a class="similar-card" href="carro.html?id=' + key + '"><img src="' + item.image + '" alt="' + item.alt + '"><div><small>' + item.brand + '</small><h3>' + item.title + '</h3><p><span>' + item.year + ' • ' + item.km + '</span><strong>' + item.price + '</strong></p></div></a>';
}).join('');

const toast = (message) => {
  const element = document.querySelector('#toast');
  element.textContent = message;
  element.classList.add('show');
  clearTimeout(window.detailToastTimer);
  window.detailToastTimer = setTimeout(() => element.classList.remove('show'), 2500);
};

let saved = localStorage.getItem('topcars-favorite-' + id) === 'true';
const favoriteButtons = document.querySelectorAll('.detail-favorite');
const syncFavorite = () => favoriteButtons.forEach((button) => {
  button.classList.toggle('saved', saved);
  const text = button.querySelector('span');
  if (text) text.textContent = saved ? 'Salvo' : 'Favoritar';
});
syncFavorite();
favoriteButtons.forEach((button) => button.addEventListener('click', () => {
  saved = !saved;
  localStorage.setItem('topcars-favorite-' + id, String(saved));
  syncFavorite();
  toast(saved ? 'Veículo salvo nos favoritos' : 'Veículo removido dos favoritos');
}));

document.querySelector('#contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  toast('Interesse enviado! A loja entrará em contato.');
  event.currentTarget.reset();
});
document.querySelector('#simulate-button').addEventListener('click', () => toast('Simulação disponível em breve.'));

document.querySelector('#share-button').addEventListener('click', async () => {
  const data = { title: document.title, text: car.title + ' na TopCars', url: window.location.href };
  if (navigator.share) {
    try { await navigator.share(data); } catch (error) { if (error.name !== 'AbortError') toast('Não foi possível compartilhar.'); }
  } else {
    await navigator.clipboard.writeText(window.location.href);
    toast('Link copiado!');
  }
});

const viewer = document.querySelector('#image-viewer');
const viewerImage = viewer.querySelector('img');
document.querySelectorAll('.gallery-tile').forEach((tile) => tile.addEventListener('click', () => {
  viewerImage.src = car.image;
  viewerImage.alt = car.alt;
  viewer.classList.add('open');
  viewer.setAttribute('aria-hidden','false');
}));
const closeViewer = () => { viewer.classList.remove('open'); viewer.setAttribute('aria-hidden','true'); };
viewer.querySelector('button').addEventListener('click', closeViewer);
viewer.addEventListener('click', (event) => { if (event.target === viewer) closeViewer(); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeViewer(); });
document.querySelector('.menu-button').addEventListener('click', () => toast('Menu: Comprar • Vender • Serviços'));
