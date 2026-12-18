// Aluno: Kaio Moraes Silva
// Semana EaD 15 - Tabuada

const inputNumero = document.getElementById('numero');
const btnGerar = document.getElementById('btnGerar');
const mensagemErro = document.getElementById('mensagemErro');
const tituloResultado = document.getElementById('tituloResultado');
const listaTabuada = document.getElementById('listaTabuada');

function gerarTabuada() {
  const valor = inputNumero.value.trim();

  if (valor === '') {
    mensagemErro.textContent = 'Por favor, digite um número válido.';
    tituloResultado.textContent = '';
    listaTabuada.innerHTML = '';
    return;
  }

  const numero = Number(valor);
  mensagemErro.textContent = '';
  tituloResultado.textContent = `Tabuada do ${numero}:`;
  listaTabuada.innerHTML = '';

  for (let i = 1; i <= 10; i++) {
    const item = document.createElement('li');
    item.textContent = `${numero} x ${i} = ${numero * i}`;
    listaTabuada.appendChild(item);
  }
}

btnGerar.addEventListener('click', gerarTabuada);

inputNumero.addEventListener('keypress', function (evento) {
  if (evento.key === 'Enter') {
    gerarTabuada();
  }
});
