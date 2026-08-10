const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

const toast = (message) => {
  const el = $('#toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => el.classList.remove('show'), 2300);
};

$$('.tab').forEach((tab) => tab.addEventListener('click', () => {
  $$('.tab').forEach((item) => item.classList.remove('active'));
  tab.classList.add('active');
  $('#query').placeholder = tab.dataset.kind === 'moto' ? 'Marca ou modelo da moto' : tab.dataset.kind === 'barco' ? 'Marca ou modelo da embarcação' : 'Marca, modelo ou palavra-chave';
}));

const filterCards = (term = '') => {
  const normalized = term.trim().toLocaleLowerCase('pt-BR');
  let visible = 0;
  $$('.car-card').forEach((card) => {
    const matches = card.dataset.search.toLocaleLowerCase('pt-BR').includes(normalized);
    card.style.display = matches ? '' : 'none';
    if (matches) visible += 1;
  });
  $('#empty-state').style.display = visible ? 'none' : 'block';
  $('#cards').style.display = visible ? 'grid' : 'none';
  return visible;
};

$('#search-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const query = $('#query').value;
  const visible = filterCards(query);
  $('#destaques').scrollIntoView({ behavior: 'smooth' });
  toast(visible ? `${visible} oferta${visible > 1 ? 's' : ''} encontrada${visible > 1 ? 's' : ''}` : 'Nenhuma oferta para essa busca');
});

$$('.categories button').forEach((button) => button.addEventListener('click', () => {
  const isActive = button.classList.contains('active');
  $$('.categories button').forEach((item) => item.classList.remove('active'));
  button.classList.toggle('active', !isActive);
  $('#query').value = isActive ? '' : button.dataset.filter;
  filterCards(isActive ? '' : button.dataset.filter);
  $('#destaques').scrollIntoView({ behavior: 'smooth' });
}));

const originalCards = $$(".car-card");
for (let round = 0; round < 2; round += 1) {
  originalCards.forEach((card) => $("#cards").appendChild(card.cloneNode(true)));
}

let saved = 0;
$$('.heart').forEach((button) => button.addEventListener('click', (event) => {
  event.stopPropagation();
  const active = button.classList.toggle('saved');
  saved += active ? 1 : -1;
  const count = $('#saved-count');
  count.textContent = saved;
  count.style.display = saved ? 'grid' : 'none';
  toast(active ? 'Veículo adicionado aos favoritos' : 'Veículo removido dos favoritos');
}));

$$('.car-card').forEach((card) => {
  const openDetails = () => { window.location.href = card.dataset.url; };
  card.addEventListener('click', (event) => {
    if (!event.target.closest('button, a')) openDetails();
  });
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openDetails();
    }
  });
});

$('.saved-link').addEventListener('click', () => toast(saved ? `Você tem ${saved} veículo${saved > 1 ? 's' : ''} salvo${saved > 1 ? 's' : ''}` : 'Você ainda não salvou veículos'));
$('#clear-search').addEventListener('click', () => { $('#query').value = ''; filterCards(); });
$('#view-all').addEventListener('click', () => { $('#query').value = ''; filterCards(); });

const dialog = $('#sell-dialog');
$$('[data-open-sell]').forEach((button) => button.addEventListener('click', (event) => {
  event.preventDefault();
  dialog.showModal();
}));
$('.close', dialog).addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
$('#sell-form').addEventListener('submit', () => setTimeout(() => toast('Recebemos seus dados. Falamos com você em breve!'), 120));

$('.menu-button').addEventListener('click', () => toast('Menu: Comprar • Vender'));
