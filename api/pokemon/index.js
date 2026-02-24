import { getAll, create } from "./data.js";

export default function handler(req, res) {

  if (req.method === "GET") {
    const pokemons = getAll();

    return res.status(200).json({
      count: pokemons.length,
      results: pokemons
    });
  }

  if (req.method === "POST") {
    const newPokemon = create(req.body);
    return res.status(201).json(newPokemon);
  }

  return res.status(405).json({ message: "Method not allowed" });
}