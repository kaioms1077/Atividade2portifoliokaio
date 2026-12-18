// Aluno: Kaio Moraes Silva
// Projeto 2 - Eventos em JavaScript: Tabuada (com Bootstrap)

const inputNumero = document.getElementById("numero");
const btnGerar = document.getElementById("btnGerar");
const listaResultado = document.getElementById("resultado");

function gerarTabuada() {
  const valor = inputNumero.value.trim();
  listaResultado.innerHTML = "";

  if (valor === "") {
    const li = document.createElement("li");
    li.className = "list-group-item list-group-item-danger";
    li.textContent = "Digite um número válido.";
    listaResultado.appendChild(li);
    return;
  }

  const numero = Number(valor);

  for (let i = 1; i <= 10; i++) {
    const li = document.createElement("li");
    li.className = "list-group-item";
    li.textContent = `${numero} x ${i} = ${numero * i}`;
    listaResultado.appendChild(li);
  }
}

btnGerar.addEventListener("click", gerarTabuada);
inputNumero.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    gerarTabuada();
  }
});
