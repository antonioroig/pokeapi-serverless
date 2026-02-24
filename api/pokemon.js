// api/pokemon.js

let pokemons = [
  { id: 1, name: "bulbasaur", types: ["grass"], height: 7, weight: 69 },
  { id: 2, name: "charmander", types: ["fire"], height: 6, weight: 85 }
];

let nextId = 3;

export default function handler(req, res) {

  // ============================
  // CORS (MUY IMPORTANTE)
  // ============================

  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  // Preflight request
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  const { method } = req;
  const { id } = req.query;

  // ============================
  // GET ALL
  // ============================

  if (method === "GET" && !id) {
    return res.status(200).json({
      count: pokemons.length,
      results: pokemons
    });
  }

  // ============================
  // GET ONE
  // ============================

  if (method === "GET" && id) {
    const pokemon = pokemons.find(p => p.id === parseInt(id));

    if (!pokemon) {
      return res.status(404).json({ message: "Not found" });
    }

    return res.status(200).json(pokemon);
  }

  // ============================
  // CREATE
  // ============================

  if (method === "POST") {

    const { name, types, height, weight } = req.body || {};

    if (!name || !types) {
      return res.status(400).json({
        message: "name and types are required"
      });
    }

    const newPokemon = {
      id: nextId++,
      name: String(name),
      types: Array.isArray(types) ? types : [],
      height: Number(height) || 0,
      weight: Number(weight) || 0
    };

    pokemons.push(newPokemon);

    return res.status(201).json(newPokemon);
  }

  // ============================
  // UPDATE
  // ============================

  if (method === "PUT") {

    if (!id) {
      return res.status(400).json({
        message: "id query param is required"
      });
    }

    const index = pokemons.findIndex(p => p.id === parseInt(id));

    if (index === -1) {
      return res.status(404).json({ message: "Not found" });
    }

    const updated = {
      ...pokemons[index],
      ...req.body,
      id: pokemons[index].id // evitar que cambien el id
    };

    pokemons[index] = updated;

    return res.status(200).json(updated);
  }

  // ============================
  // DELETE
  // ============================

  if (method === "DELETE") {

    if (!id) {
      return res.status(400).json({
        message: "id query param is required"
      });
    }

    const index = pokemons.findIndex(p => p.id === parseInt(id));

    if (index === -1) {
      return res.status(404).json({ message: "Not found" });
    }

    pokemons.splice(index, 1);

    return res.status(200).json({ message: "Deleted" });
  }

  // ============================
  // METHOD NOT ALLOWED
  // ============================

  return res.status(405).json({ message: "Method not allowed" });
}