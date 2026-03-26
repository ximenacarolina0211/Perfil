const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

let usuarios = [
  { id: 1, nombre: "Ana", email: "ana@example.com" },
  { id: 2, nombre: "Luis", email: "luis@example.com" },
];

let siguienteId = usuarios.length + 1;

app.get("/", (req, res) => {
  res.json({
    message: "API CRUD de usuarios activa",
    endpoints: [
      "GET /usuarios",
      "GET /usuarios/:id",
      "POST /usuarios",
      "PUT /usuarios/:id",
      "DELETE /usuarios/:id",
    ],
  });
});

app.get("/usuarios", (req, res) => {
  res.json(usuarios);
});

app.get("/usuarios/:id", (req, res) => {
  const id = Number(req.params.id);
  const usuario = usuarios.find((item) => item.id === id);

  if (!usuario) {
    return res.status(404).json({ message: "Usuario no encontrado" });
  }

  res.json(usuario);
});

app.post("/usuarios", (req, res) => {
  const { nombre, email } = req.body;

  if (!nombre || !email) {
    return res.status(400).json({ message: "nombre y email son obligatorios" });
  }

  const nuevoUsuario = {
    id: siguienteId++,
    nombre,
    email,
  };

  usuarios.push(nuevoUsuario);
  res.status(201).json(nuevoUsuario);
});

app.put("/usuarios/:id", (req, res) => {
  const id = Number(req.params.id);
  const { nombre, email } = req.body;
  const indice = usuarios.findIndex((item) => item.id === id);

  if (indice === -1) {
    return res.status(404).json({ message: "Usuario no encontrado" });
  }

  if (!nombre || !email) {
    return res.status(400).json({ message: "nombre y email son obligatorios" });
  }

  usuarios[indice] = { id, nombre, email };
  res.json(usuarios[indice]);
});

app.delete("/usuarios/:id", (req, res) => {
  const id = Number(req.params.id);
  const existe = usuarios.some((item) => item.id === id);

  if (!existe) {
    return res.status(404).json({ message: "Usuario no encontrado" });
  }

  usuarios = usuarios.filter((item) => item.id !== id);
  res.json({ message: "Usuario eliminado" });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
