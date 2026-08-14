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