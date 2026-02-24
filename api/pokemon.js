let pokemons = [
  { id: 1, name: "bulbasaur", types: ["grass"], height: 7, weight: 69 },
  { id: 2, name: "charmander", types: ["fire"], height: 6, weight: 85 }
];

export default function handler(req, res) {

  const { method } = req;
  const { id } = req.query;

  // GET ALL
  if (method === "GET" && !id) {
    return res.status(200).json({
      count: pokemons.length,
      results: pokemons
    });
  }

  // GET ONE
  if (method === "GET" && id) {
    const pokemon = pokemons.find(p => p.id === parseInt(id));
    if (!pokemon) {
      return res.status(404).json({ message: "Not found" });
    }
    return res.status(200).json(pokemon);
  }

  // CREATE
  if (method === "POST") {
    const newPokemon = {
      id: pokemons.length + 1,
      ...req.body
    };
    pokemons.push(newPokemon);
    return res.status(201).json(newPokemon);
  }

  // UPDATE
  if (method === "PUT") {
    const index = pokemons.findIndex(p => p.id === parseInt(id));
    if (index === -1) {
      return res.status(404).json({ message: "Not found" });
    }

    pokemons[index] = { ...pokemons[index], ...req.body };
    return res.status(200).json(pokemons[index]);
  }

  // DELETE
  if (method === "DELETE") {
    const index = pokemons.findIndex(p => p.id === parseInt(id));
    if (index === -1) {
      return res.status(404).json({ message: "Not found" });
    }

    pokemons.splice(index, 1);
    return res.status(200).json({ message: "Deleted" });
  }

  return res.status(405).json({ message: "Method not allowed" });
}