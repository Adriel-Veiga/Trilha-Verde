//localização dos bairros
const bairros = [
  {
    nome: "Boqueirão",
    coords: [-24.0079291,-46.4136003],
  },
  {
    nome: "Guilhermina",
    coords: [-24.0077421,-46.4225657],
  },
  {
    nome: "Real",
    coords: [-24.06679,-46.564302],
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

  marker.on('click', function() {
    console.log('Clicou no bairro:', bairro.nome);
  });
});