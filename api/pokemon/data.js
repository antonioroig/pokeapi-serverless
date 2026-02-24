let pokemons = [
  {
    id: 1,
    name: "bulbasaur",
    types: ["grass", "poison"],
    height: 7,
    weight: 69
  },
  {
    id: 2,
    name: "charmander",
    types: ["fire"],
    height: 6,
    weight: 85
  }
];

export function getAll() {
  return pokemons;
}

export function getById(id) {
  return pokemons.find(p => p.id === id);
}

export function create(pokemon) {
  const newPokemon = {
    id: pokemons.length + 1,
    ...pokemon
  };
  pokemons.push(newPokemon);
  return newPokemon;
}

export function update(id, data) {
  const index = pokemons.findIndex(p => p.id === id);
  if (index === -1) return null;

  pokemons[index] = { ...pokemons[index], ...data };
  return pokemons[index];
}

export function remove(id) {
  const index = pokemons.findIndex(p => p.id === id);
  if (index === -1) return false;

  pokemons.splice(index, 1);
  return true;
}