const test = require("node:test");
const assert = require("node:assert/strict");

const {
  SPECIES_CATALOG,
  MAP_TILES,
  CATEGORY_LABELS,
  NEIGHBORHOODS,
  resolveAnimals,
  getCategoryLabel
} = require("../js/script.js");

test("resolveAnimals retorna as espécies da categoria do bairro", () => {
  const cantoDoForte = NEIGHBORHOODS.find(bairro => bairro.name === "Canto do Forte");
  const marineAnimals = resolveAnimals(cantoDoForte, "marine");

  assert.deepEqual(
    marineAnimals.map(animal => animal.popularName),
    ["Camarão", "Siri"]
  );
});

test("resolveAnimals retorna lista vazia para categoria ausente ou bairro nulo", () => {
  const guilhermina = NEIGHBORHOODS.find(bairro => bairro.name === "Guilhermina");

  assert.deepEqual(resolveAnimals(guilhermina, "extinct"), []);
  assert.deepEqual(resolveAnimals(guilhermina, undefined), []);
  assert.deepEqual(resolveAnimals(null, "marine"), []);
  assert.deepEqual(resolveAnimals({ name: "Sem animais" }, "marine"), []);
  assert.deepEqual(resolveAnimals({ animals: { marine: null } }, "marine"), []);
});

test("todos os bairros referenciam espécies válidas do catálogo", () => {
  for (const neighborhood of NEIGHBORHOODS) {
    for (const category of Object.keys(CATEGORY_LABELS)) {
      const speciesIds = neighborhood.animals[category];
      assert.ok(Array.isArray(speciesIds), `${neighborhood.name} deve ter a categoria ${category}`);

      for (const id of speciesIds) {
        assert.ok(SPECIES_CATALOG[id], `${neighborhood.name} referencia espécie inexistente: ${id}`);
      }
    }
  }
});

test("todas as espécies do catálogo possuem dados completos", () => {
  const requiredFields = ["popularName", "scientificName", "photo", "status", "description"];

  for (const [id, species] of Object.entries(SPECIES_CATALOG)) {
    for (const field of requiredFields) {
      assert.equal(typeof species[field], "string", `${id}.${field} deve ser string`);
      assert.ok(species[field].trim().length > 0, `${id}.${field} não pode ser vazio`);
    }
    assert.match(species.photo, /^img\/.+\.(jpe?g|png|webp)$/, `${id}.photo deve apontar para uma imagem`);
  }
});

test("MAP_TILES usa provedor público do OpenStreetMap sem chave de API", () => {
  assert.equal(MAP_TILES.url, "https://tile.openstreetmap.org/{z}/{x}/{y}.png");
  assert.ok(!MAP_TILES.url.includes("cartocdn"));
  assert.match(MAP_TILES.attribution, /OpenStreetMap/);
});

test("getCategoryLabel traduz as categorias conhecidas e faz fallback", () => {
  assert.equal(getCategoryLabel("marine"), "Marinhos");
  assert.equal(getCategoryLabel("terrestrial"), "Terrestres");
  assert.equal(getCategoryLabel("birds"), "Aves");
  assert.equal(getCategoryLabel("unknown"), "unknown");
  assert.equal(getCategoryLabel(undefined), "");
});
