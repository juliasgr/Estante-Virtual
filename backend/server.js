const express = require("express");
const cors = require("cors");
const db = require("./database");

const app = express();
app.use(cors());
app.use(express.json());

// 📚 Listar todos os livros
app.get("/livros", (req, res) => {
  const { titulo, autor, ano, genero } = req.query;

  let sql = "SELECT * FROM livros WHERE 1=1";
  const params = [];

  if (titulo) { sql += " AND titulo LIKE ?"; params.push(`%${titulo}%`); }
  if (autor) { sql += " AND autor LIKE ?"; params.push(`%${autor}%`); }
  if (ano) { sql += " AND ano = ?"; params.push(ano); }
  if (genero) { sql += " AND genero LIKE ?"; params.push(`%${genero}%`); }

  db.all(sql, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// ➕ Adicionar livro
app.post("/livros", (req, res) => {
  const { titulo, autor, ano, paginas, genero } = req.body;
  db.run(
    "INSERT INTO livros (titulo, autor, ano, paginas, genero) VALUES (?, ?, ?, ?, ?)",
    [titulo, autor, ano, paginas, genero],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID });
    }
  );
});

// ❌ Deletar livro
app.delete("/livros/:id", (req, res) => {
  db.run("DELETE FROM livros WHERE id = ?", req.params.id, function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
});

app.listen(3000, () => console.log("Servidor rodando em http://localhost:3000"));
