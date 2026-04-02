const form = document.getElementById("formCandidato");
const lista = document.getElementById("lista");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const partido = document.getElementById("partido").value;
  const numero = document.getElementById("numero").value;

  criarCandidato({
    id: Date.now(),
    nome,
    partido,
    numero
  });

  renderizar();
  form.reset();
});

function renderizar() {
  lista.innerHTML = "";

  listarCandidatos().forEach((candidato, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${candidato.nome} - ${candidato.partido} - ${candidato.numero}
      <button onclick="remover(${index})">Excluir</button>
    `;

    lista.appendChild(li);
  });
}

function remover(index) {
  deletarCandidato(index);
  renderizar();
}

renderizar();