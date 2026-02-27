import express from "express";
import { tarefas } from "./dados.js";

const app = express();
const PORTA = 3000;

app.use(express.json());

let proximoId = 3;

// GET - listar tarefas
app.get("/tarefas", (req, res) => {
  res.status(200).json(tarefas);
});

// POST - criar tarefa
app.post("/tarefas", (req, res) => {
  const { titulo } = req.body;

  if (!titulo || titulo.trim() === "") {
    return res.status(400).json({ erro: "Título é obrigatório." });
  }

  const novaTarefa = {
    id: proximoId++,
    titulo,
    concluida: false
  };

  tarefas.push(novaTarefa);

  res.status(201).json(novaTarefa);
});

// iniciar servidor
app.listen(PORTA, () => {
  console.log(`Servidor rodando em http://localhost:${PORTA}`);
});