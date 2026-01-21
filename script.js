let contador = 0;

document.querySelector("#mais").onclick = function () {
  contador = contador + 1;
  document.querySelector("#numero").innerText = contador;
};

document.querySelector("#menos").onclick = function () {
  contador = contador - 1;
  document.querySelector("#numero").innerText = contador;
};

document.querySelector("#zerar").onclick = function () {
  contador = 0;
  document.querySelector("#numero").innerText = contador;
};
