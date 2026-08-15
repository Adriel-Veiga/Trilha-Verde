//localização dos bairros
const bairros = [
  {
    nome: "Canto do Forte",
    coords: [-24.0087776, -46.3962465],
    animais: {
      marinhos: [
        { nomePopular: "Camarão", nomeCientifico: "Litopenaeus schmitti", foto: "img/camarao.jpg", status: "Não ameaçada", descricao: "Crustáceo comum em águas costeiras rasas, importante na pesca artesanal." },
        { nomePopular: "Siri", nomeCientifico: "Callinectes danae", foto: "img/siri.jpg", status: "Não ameaçada", descricao: "Crustáceo encontrado em fundos arenosos e manguezais próximos à costa." }
      ],
      terrestres: [
        { nomePopular: "Tatu", nomeCientifico: "Dasypus novemcinctus", foto: "img/tatu.jpg", status: "Pouco preocupante", descricao: "Mamífero cavador, ativo à noite, comum em áreas de vegetação próximas à orla." },
        { nomePopular: "Coelho", nomeCientifico: "Sylvilagus brasiliensis", foto: "img/coelho.jpg", status: "Não ameaçada", descricao: "Mamífero herbívoro de pequeno porte, encontrado em áreas de vegetação rasteira." }
      ],
      aves: [
        { nomePopular: "Gaivota", nomeCientifico: "Larus dominicanus", foto: "img/gaivota.jpg", status: "Não ameaçada", descricao: "Ave marinha comum ao longo de toda a costa, costuma seguir barcos de pesca." },
        { nomePopular: "Pardal", nomeCientifico: "Passer domesticus", foto: "img/pardal.jpg", status: "Não ameaçada", descricao: "Ave pequena, muito adaptada a áreas urbanas e residenciais." }
      ]
    }
  },
  {
    nome: "Parque da Cidade",
    coords: [-23.997022, -46.415542],
    animais: {
      marinhos: [
        { nomePopular: "Camarão", nomeCientifico: "Litopenaeus schmitti", foto: "img/camarao.jpg", status: "Não ameaçada", descricao: "Crustáceo comum em águas costeiras rasas, importante na pesca artesanal." },
        { nomePopular: "Siri", nomeCientifico: "Callinectes danae", foto: "img/siri.jpg", status: "Não ameaçada", descricao: "Crustáceo encontrado em fundos arenosos e manguezais próximos à costa." }
      ],
      terrestres: [
        { nomePopular: "Tatu", nomeCientifico: "Dasypus novemcinctus", foto: "img/tatu.jpg", status: "Pouco preocupante", descricao: "Mamífero cavador, ativo à noite, comum em áreas de vegetação próximas à orla." },
        { nomePopular: "Coelho", nomeCientifico: "Sylvilagus brasiliensis", foto: "img/coelho.jpg", status: "Não ameaçada", descricao: "Mamífero herbívoro de pequeno porte, encontrado em áreas de vegetação rasteira." }
      ],
      aves: [
        { nomePopular: "Gaivota", nomeCientifico: "Larus dominicanus", foto: "img/gaivota.jpg", status: "Não ameaçada", descricao: "Ave marinha comum ao longo de toda a costa, costuma seguir barcos de pesca." },
        { nomePopular: "Pardal", nomeCientifico: "Passer domesticus", foto: "img/pardal.jpg", status: "Não ameaçada", descricao: "Ave pequena, muito adaptada a áreas urbanas e residenciais." }
      ]
    }
  },
  {
    nome: "Boqueirão",
    coords: [-24.0079291, -46.4136003],
    animais: {
      marinhos: [
        { nomePopular: "Tainha", nomeCientifico: "Mugil liza", foto: "img/tainha.jpg", status: "Não ameaçada", descricao: "Peixe comum na costa brasileira, importante na pesca artesanal local." },
        { nomePopular: "Corvina", nomeCientifico: "Micropogonias furnieri", foto: "img/corvina.jpg", status: "Não ameaçada", descricao: "Espécie encontrada em águas costeiras rasas e estuários." }
      ],
      terrestres: [
        { nomePopular: "Tatu-galinha", nomeCientifico: "Dasypus novemcinctus", foto: "img/tatu-galinha.jpg", status: "Pouco preocupante", descricao: "Mamífero noturno, cavador, encontrado em áreas de mata próximas à orla." }
      ],
      aves: [
        { nomePopular: "Garça-branca", nomeCientifico: "Ardea alba", foto: "img/garca.jpg", status: "Não ameaçada", descricao: "Ave comum em manguezais e áreas alagadas da região." }
      ]
    }
  },
  {
    nome: "Guilhermina",
    coords: [-24.0077421, -46.4225657],
    animais: {
      marinhos: [
        { nomePopular: "Robalo", nomeCientifico: "Centropomus undecimalis", foto: "img/robalo.jpg", status: "Não ameaçada", descricao: "Peixe predador comum em estuários e águas costeiras rasas." }
      ],
      terrestres: [
        { nomePopular: "Gambá", nomeCientifico: "Didelphis aurita", foto: "img/gamba.jpg", status: "Não ameaçada", descricao: "Marsupial noturno, comum em áreas urbanas próximas a vegetação." }
      ],
      aves: [
        { nomePopular: "Beija-flor", nomeCientifico: "Trochilidae", foto: "img/beija-flor.jpg", status: "Não ameaçada", descricao: "Ave pequena, conhecida por se alimentar do néctar de flores em voo." }
      ]
    }
  },
  {
    nome: "Real",
    coords: [-24.06679, -46.564302],
    animais: {
      marinhos: [],
      terrestres: [
        { nomePopular: "Ouriço", nomeCientifico: "Sphiggurus villosus", foto: "img/ourico.jpg", status: "Pouco preocupante", descricao: "Mamífero de hábitos noturnos, com espinhos que servem de proteção contra predadores." }
      ],
      aves: [
        { nomePopular: "Coruja-buraqueira", nomeCientifico: "Athene cunicularia", foto: "img/coruja.jpg", status: "Não ameaçada", descricao: "Ave de hábitos diurnos e noturnos, costuma viver em buracos no solo." }
      ]
    }
  }
];

const praiaGrandeCoords = [-24.0086, -46.4127];

// começa o mapa dentro da div #map
const map = L.map('map', {
  center: praiaGrandeCoords,
  zoom: 13,
  zoomControl: true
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

// referências aos elementos do modal de bairro
const modal = document.getElementById('modal-bairro');
const modalTitulo = document.getElementById('modal-titulo');
const listaAnimais = document.getElementById('lista-animais');
const botaoFechar = document.getElementById('fechar-modal');
const abas = document.querySelectorAll('.aba');

let bairroAtual = null;
let categoriaAtual = 'marinhos';

function abrirModal(bairro) {
  bairroAtual = bairro;
  categoriaAtual = 'marinhos';
  modalTitulo.textContent = bairro.nome;
  modal.classList.remove('escondido');

  abas.forEach(a => a.classList.remove('ativa'));
  abas[0].classList.add('ativa');

  renderizarLista(categoriaAtual);
}

function renderizarLista(categoria) {
  listaAnimais.innerHTML = '';

  const animaisDaCategoria = bairroAtual.animais[categoria];

  if (animaisDaCategoria.length === 0) {
    listaAnimais.innerHTML = '<p>Nenhum registro nessa categoria ainda.</p>';
    return;
  }

  animaisDaCategoria.forEach(function(animal) {
    const item = document.createElement('div');
    item.classList.add('item-animal');
    item.textContent = animal.nomePopular;

    item.addEventListener('click', function() {
      abrirFichaAnimal(animal);
    });

    listaAnimais.appendChild(item);
  });
}

// clique nas abas troca a categoria exibida
abas.forEach(function(aba) {
  aba.addEventListener('click', function() {
    abas.forEach(a => a.classList.remove('ativa'));
    aba.classList.add('ativa');
    categoriaAtual = aba.dataset.categoria;
    renderizarLista(categoriaAtual);
  });
});

// fechar modal do bairro
botaoFechar.addEventListener('click', function() {
  modal.classList.add('escondido');
});

// referências ao modal da ficha do animal
const modalAnimal = document.getElementById('modal-animal');
const botaoFecharAnimal = document.getElementById('fechar-modal-animal');

function abrirFichaAnimal(animal) {
  document.getElementById('animal-nome-popular').textContent = animal.nomePopular;
  document.getElementById('animal-nome-cientifico').textContent = animal.nomeCientifico;
  document.getElementById('animal-foto').src = animal.foto;
  document.getElementById('animal-foto').alt = animal.nomePopular;
  document.getElementById('animal-categoria').textContent = categoriaAtual;
  document.getElementById('animal-status').textContent = animal.status;
  document.getElementById('animal-descricao').textContent = animal.descricao;

  modalAnimal.classList.remove('escondido');
}

botaoFecharAnimal.addEventListener('click', function() {
  modalAnimal.classList.add('escondido');
});

// criação dos marcadores
bairros.forEach(function(bairro) {
  const marker = L.marker(bairro.coords, { icon: iconeBairro }).addTo(map);

  marker.on('click', function() {
    abrirModal(bairro);
  });
});