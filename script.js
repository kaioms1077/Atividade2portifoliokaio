const inputNum = document.getElementById("num");
const btnGerar = document.getElementById("gerar");
const resultado = document.getElementById("resultado");

function montarTabuada() {
  const valor = inputNum.value;
  resultado.innerHTML = "";

  if (valor === "") {
    resultado.innerHTML = '<li class="list-group-item text-danger">Informe um número primeiro.</li>';
    return;
  }

  const n = Number(valor);
  for (let i = 1; i <= 10; i++) {
    const li = document.createElement("li");
    li.className = "list-group-item";
    li.textContent = ${n} x ${i} = ${n * i};
    resultado.appendChild(li);
  }
}

btnGerar.addEventListener("click", montarTabuada);
inputNum.addEventListener("keypress", (e) => {
  if (e.key === "Enter") montarTabuada();
});
