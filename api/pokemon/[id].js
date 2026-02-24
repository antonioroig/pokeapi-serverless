import { getById, update, remove } from "./data.js";

export default function handler(req, res) {

  const id = parseInt(req.query.id);
  const pokemon = getById(id);

  if (!pokemon) {
    return res.status(404).json({ message: "Pokemon not found" });
  }

  if (req.method === "GET") {
    return res.status(200).json(pokemon);
  }

  if (req.method === "PUT") {
    const updated = update(id, req.body);
    return res.status(200).json(updated);
  }

  if (req.method === "DELETE") {
    remove(id);
    return res.status(200).json({ message: "Deleted" });
  }

  return res.status(405).json({ message: "Method not allowed" });
}