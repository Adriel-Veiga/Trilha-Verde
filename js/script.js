//localização dos bairros
const bairros = [
  {
    nome: "Boqueirão",
    coords: [-24.0058, -46.4102],
    animais: {
      marinhos: ["Tainha", "Corvina"],
      terrestres: ["Tatu-galinha"],
      aves: ["Garça-branca"]
    }
  },
  {
    nome: "Guilhermina",
    coords: [-24.0021, -46.3980],
    animais: {
      marinhos: ["Robalo"],
      terrestres: ["Gambá"],
      aves: ["Beija-flor"]
    }
  },
  {
    nome: "Real",
    coords: [-24.0180, -46.4250],
    animais: {
      marinhos: [],
      terrestres: ["Ouriço"],
      aves: ["Coruja-buraqueira"]
    }
  }
];
const praiaGrandeCoords = [-24.0086, -46.4127];

// começa o mapa dentro da div #map
const map = L.map('map', {
  center: praiaGrandeCoords, // onde começa o mapa 
  zoom: 13,                  // nível de zoom inicial
  zoomControl: true          // mostra o zoom
});

// adiciona o mapa base do OpenStreetMap
L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
  maxZoom: 19
}).addTo(map);
//marcador 
const iconeBairro = L.divIcon({
  className: 'marcador-bairro',
  iconSize: [20, 20]
});

// cria um marcador para cada bairro
bairros.forEach(function(bairro) {
  const marker = L.marker(bairro.coords, { icon: iconeBairro }).addTo(map);

// referências aos elementos do modal
const modal = document.getElementById('modal-bairro');
const modalTitulo = document.getElementById('modal-titulo');
const listaAnimais = document.getElementById('lista-animais');
const botaoFechar = document.getElementById('fechar-modal');
const abas = document.querySelectorAll('.aba');

let bairroAtual = null; // guarda qual bairro está aberto no momento

function abrirModal(bairro) {
  bairroAtual = bairro;
  modalTitulo.textContent = bairro.nome;
  modal.classList.remove('escondido');

  // reseta a aba pr abrir em marinhos
  abas.forEach(a => a.classList.remove('ativa'));
  abas[0].classList.add('ativa');

  renderizarLista('marinhos');
}

function renderizarLista(categoria) {
  listaAnimais.innerHTML = ''; // limpa a lista anterior

  const animaisDaCategoria = bairroAtual.animais[categoria];

  if (animaisDaCategoria.length === 0) {
    listaAnimais.innerHTML = '<p>Nenhum registro nessa categoria ainda.</p>';
    return;
  }

  animaisDaCategoria.forEach(function(nomeAnimal) {
    const item = document.createElement('div');
    item.classList.add('item-animal');
    item.textContent = nomeAnimal;
    listaAnimais.appendChild(item);
  });
}

// clique nas abas troca a categoria exibida
abas.forEach(function(aba) {
  aba.addEventListener('click', function() {
    abas.forEach(a => a.classList.remove('ativa'));
    aba.classList.add('ativa');
    renderizarLista(aba.dataset.categoria);
  });
});

// fechar modal
botaoFechar.addEventListener('click', function() {
  modal.classList.add('escondido');
});

// criação dos marcadores 
bairros.forEach(function(bairro) {
  const marker = L.marker(bairro.coords, { icon: iconeBairro }).addTo(map);

  marker.on('click', function() {
    abrirModal(bairro);
  });
});
});