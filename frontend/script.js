const API_URL = "http://localhost:3000/livros"; // altere para sua URL online se publicar

const livroForm = document.getElementById("livroForm");
const tabela = document.querySelector("#tabelaLivros tbody");

// Adicionar livro
livroForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const livro = {
    titulo: document.getElementById("titulo").value,
    autor: document.getElementById("autor").value,
    ano: document.getElementById("ano").value,
    paginas: document.getElementById("paginas").value,
    genero: document.getElementById("genero").value,
  };

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(livro),
  });

  livroForm.reset();
  carregarLivros();
});

// Carregar livros
async function carregarLivros() {
  const res = await fetch(API_URL);
  const livros = await res.json();

  tabela.innerHTML = "";

  livros.forEach((livro) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${livro.titulo}</td>
      <td>${livro.autor}</td>
      <td>${livro.ano}</td>
      <td>${livro.paginas}</td>
      <td>${livro.genero}</td>
    `;
    tabela.appendChild(tr);
  });
}

// Filtros
document.querySelectorAll("#filtros input").forEach(input => {
  input.addEventListener("input", () => filtrarLivros());
});

async function filtrarLivros() {
  const res = await fetch(API_URL);
  const livros = await res.json();

  const titulo = document.getElementById("filtroTitulo").value.toLowerCase();
  const autor = document.getElementById("filtroAutor").value.toLowerCase();
  const ano = document.getElementById("filtroAno").value;
  const genero = document.getElementById("filtroGenero").value.toLowerCase();

  const filtrados = livros.filter(livro =>
    livro.titulo.toLowerCase().includes(titulo) &&
    livro.autor.toLowerCase().includes(autor) &&
    (ano === "" || livro.ano == ano) &&
    livro.genero.toLowerCase().includes(genero)
  );

  tabela.innerHTML = "";
  filtrados.forEach((livro) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${livro.titulo}</td>
      <td>${livro.autor}</td>
      <td>${livro.ano}</td>
      <td>${livro.paginas}</td>
      <td>${livro.genero}</td>
    `;
    tabela.appendChild(tr);
  });
}

carregarLivros();
