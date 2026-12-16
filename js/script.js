const SPECIES_CATALOG = {
  camarao: {
    popularName: "Camarão",
    scientificName: "Litopenaeus schmitti",
    photo: "img/camarao.jpg",
    status: "Não ameaçada",
    description: "Crustáceo comum em águas costeiras rasas, importante na pesca artesanal."
  },
  siri: {
    popularName: "Siri",
    scientificName: "Callinectes danae",
    photo: "img/siri.jpg",
    status: "Não ameaçada",
    description: "Crustáceo encontrado em fundos arenosos e manguezais próximos à costa."
  },
  tatu: {
    popularName: "Tatu",
    scientificName: "Dasypus novemcinctus",
    photo: "img/tatu.jpg",
    status: "Pouco preocupante",
    description: "Mamífero cavador, ativo à noite, comum em áreas de vegetação próximas à orla."
  },
  coelho: {
    popularName: "Coelho",
    scientificName: "Sylvilagus brasiliensis",
    photo: "img/coelho.jpg",
    status: "Não ameaçada",
    description: "Mamífero herbívoro de pequeno porte, encontrado em áreas de vegetação rasteira."
  },
  gaivota: {
    popularName: "Gaivota",
    scientificName: "Larus dominicanus",
    photo: "img/gaivota.jpg",
    status: "Não ameaçada",
    description: "Ave marinha comum ao longo de toda a costa, costuma seguir barcos de pesca."
  },
  pardal: {
    popularName: "Pardal",
    scientificName: "Passer domesticus",
    photo: "img/pardal.jpg",
    status: "Não ameaçada",
    description: "Ave pequena, muito adaptada a áreas urbanas e residenciais."
  },
  tainha: {
    popularName: "Tainha",
    scientificName: "Mugil liza",
    photo: "img/tainha.jpg",
    status: "Não ameaçada",
    description: "Peixe comum na costa brasileira, importante na pesca artesanal local."
  },
  corvina: {
    popularName: "Corvina",
    scientificName: "Micropogonias furnieri",
    photo: "img/corvina.jpg",
    status: "Não ameaçada",
    description: "Espécie encontrada em águas costeiras rasas e estuários."
  },
  "tatu-galinha": {
    popularName: "Tatu-galinha",
    scientificName: "Dasypus novemcinctus",
    photo: "img/tatu-galinha.jpg",
    status: "Pouco preocupante",
    description: "Mamífero noturno, cavador, encontrado em áreas de mata próximas à orla."
  },
  garca: {
    popularName: "Garça-branca",
    scientificName: "Ardea alba",
    photo: "img/garca.jpg",
    status: "Não ameaçada",
    description: "Ave comum em manguezais e áreas alagadas da região."
  },
  robalo: {
    popularName: "Robalo",
    scientificName: "Centropomus undecimalis",
    photo: "img/robalo.jpg",
    status: "Não ameaçada",
    description: "Peixe predador comum em estuários e águas costeiras rasas."
  },
  gamba: {
    popularName: "Gambá",
    scientificName: "Didelphis aurita",
    photo: "img/gamba.jpg",
    status: "Não ameaçada",
    description: "Marsupial noturno, comum em áreas urbanas próximas a vegetação."
  },
  "beija-flor": {
    popularName: "Beija-flor",
    scientificName: "Trochilidae",
    photo: "img/beija-flor.jpg",
    status: "Não ameaçada",
    description: "Ave pequena, conhecida por se alimentar do néctar de flores em voo."
  },
  ourico: {
    popularName: "Ouriço",
    scientificName: "Sphiggurus villosus",
    photo: "img/ourico.jpg",
    status: "Pouco preocupante",
    description: "Mamífero de hábitos noturnos, com espinhos que servem de proteção contra predadores."
  },
  coruja: {
    popularName: "Coruja-buraqueira",
    scientificName: "Athene cunicularia",
    photo: "img/coruja.jpg",
    status: "Não ameaçada",
    description: "Ave de hábitos diurnos e noturnos, costuma viver em buracos no solo."
  }
};

const MAP_TILES = {
  url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  maxZoom: 19
};

const CATEGORY_LABELS = {
  marine: "Marinhos",
  terrestrial: "Terrestres",
  birds: "Aves"
};

const NEIGHBORHOODS = [
  {
    name: "Canto do Forte",
    coords: [-24.0087776, -46.3962465],
    animals: {
      marine: ["camarao", "siri"],
      terrestrial: ["tatu", "coelho"],
      birds: ["gaivota", "pardal"]
    }
  },
  {
    name: "Parque da Cidade",
    coords: [-23.997022, -46.415542],
    animals: {
      marine: ["camarao", "siri"],
      terrestrial: ["tatu", "coelho"],
      birds: ["gaivota", "pardal"]
    }
  },
  {
    name: "Boqueirão",
    coords: [-24.0079291, -46.4136003],
    animals: {
      marine: ["tainha", "corvina"],
      terrestrial: ["tatu-galinha"],
      birds: ["garca"]
    }
  },
  {
    name: "Guilhermina",
    coords: [-24.0077421, -46.4225657],
    animals: {
      marine: ["robalo"],
      terrestrial: ["gamba"],
      birds: ["beija-flor"]
    }
  },
  {
    name: "Real",
    coords: [-24.06679, -46.564302],
    animals: {
      marine: [],
      terrestrial: ["ourico"],
      birds: ["coruja"]
    }
  }
];

function resolveAnimals(neighborhood, category) {
  const speciesIds = neighborhood?.animals?.[category];
  if (!Array.isArray(speciesIds)) {
    return [];
  }
  return speciesIds.map(id => SPECIES_CATALOG[id]).filter(Boolean);
}

function getCategoryLabel(category) {
  return CATEGORY_LABELS[category] ?? category ?? "";
}

function initApp() {
  const praiaGrandeCoords = [-24.0086, -46.4127];

  const map = L.map("map", {
    center: praiaGrandeCoords,
    zoom: 13,
    zoomControl: true
  });

  L.tileLayer(MAP_TILES.url, {
    attribution: MAP_TILES.attribution,
    maxZoom: MAP_TILES.maxZoom
  }).addTo(map);

  const neighborhoodIcon = L.divIcon({
    className: "marcador-bairro",
    iconSize: [20, 20]
  });

  const neighborhoodModal = document.getElementById("modal-bairro");
  const neighborhoodTitle = document.getElementById("modal-titulo");
  const animalList = document.getElementById("lista-animais");
  const closeNeighborhoodButton = document.getElementById("fechar-modal");
  const tabs = document.querySelectorAll(".aba");

  const animalModal = document.getElementById("modal-animal");
  const closeAnimalButton = document.getElementById("fechar-modal-animal");
  const animalPopularName = document.getElementById("animal-nome-popular");
  const animalScientificName = document.getElementById("animal-nome-cientifico");
  const animalPhoto = document.getElementById("animal-foto");
  const animalPhotoFallback = document.getElementById("animal-foto-fallback");
  const animalCategory = document.getElementById("animal-categoria");
  const animalStatus = document.getElementById("animal-status");
  const animalDescription = document.getElementById("animal-descricao");

  let currentNeighborhood = null;
  let currentCategory = "marine";

  function setActiveTab(category) {
    currentCategory = category;
    tabs.forEach(tab => {
      const isActive = tab.dataset.category === category;
      tab.classList.toggle("ativa", isActive);
      tab.setAttribute("aria-pressed", String(isActive));
    });
  }

  function closeAnimalProfile() {
    animalModal.classList.add("escondido");
    animalPhoto.removeAttribute("src");
  }

  function closeNeighborhoodModal() {
    closeAnimalProfile();
    neighborhoodModal.classList.add("escondido");
  }

  function openNeighborhoodModal(neighborhood) {
    currentNeighborhood = neighborhood;
    neighborhoodTitle.textContent = neighborhood.name;
    neighborhoodModal.classList.remove("escondido");
    setActiveTab("marine");
    renderAnimalList(currentCategory);
  }

  function renderAnimalList(category) {
    animalList.replaceChildren();

    const animals = resolveAnimals(currentNeighborhood, category);
    if (animals.length === 0) {
      const message = document.createElement("p");
      message.textContent = "Nenhum registro nessa categoria ainda.";
      animalList.appendChild(message);
      return;
    }

    animals.forEach(animal => {
      const item = document.createElement("button");
      item.type = "button";
      item.classList.add("item-animal");
      item.textContent = animal.popularName;
      item.addEventListener("click", function() {
        openAnimalProfile(animal);
      });
      animalList.appendChild(item);
    });
  }

  function openAnimalProfile(animal) {
    animalPopularName.textContent = animal.popularName;
    animalScientificName.textContent = animal.scientificName;
    animalPhotoFallback.hidden = true;
    animalPhoto.hidden = false;
    animalPhoto.alt = animal.popularName;
    animalPhoto.src = animal.photo;
    animalCategory.textContent = getCategoryLabel(currentCategory);
    animalStatus.textContent = animal.status;
    animalDescription.textContent = animal.description;
    animalModal.classList.remove("escondido");
  }

  animalPhoto.addEventListener("error", function() {
    animalPhoto.hidden = true;
    animalPhotoFallback.hidden = false;
  });

  tabs.forEach(tab => {
    tab.addEventListener("click", function() {
      setActiveTab(tab.dataset.category);
      renderAnimalList(currentCategory);
    });
  });

  closeNeighborhoodButton.addEventListener("click", closeNeighborhoodModal);
  closeAnimalButton.addEventListener("click", closeAnimalProfile);

  neighborhoodModal.addEventListener("click", function(event) {
    if (event.target === neighborhoodModal) {
      closeNeighborhoodModal();
    }
  });

  animalModal.addEventListener("click", function(event) {
    if (event.target === animalModal) {
      closeAnimalProfile();
    }
  });

  document.addEventListener("keydown", function(event) {
    if (event.key !== "Escape") {
      return;
    }
    if (!animalModal.classList.contains("escondido")) {
      closeAnimalProfile();
    } else if (!neighborhoodModal.classList.contains("escondido")) {
      closeNeighborhoodModal();
    }
  });

  NEIGHBORHOODS.forEach(neighborhood => {
    const marker = L.marker(neighborhood.coords, { icon: neighborhoodIcon }).addTo(map);
    marker.on("click", function() {
      openNeighborhoodModal(neighborhood);
    });
  });
}

if (typeof document !== "undefined") {
  initApp();
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    SPECIES_CATALOG,
    MAP_TILES,
    CATEGORY_LABELS,
    NEIGHBORHOODS,
    resolveAnimals,
    getCategoryLabel
  };
}
