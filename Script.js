let numero = 0;

const pantalla = document.getElementById("numero");
const texto = document.getElementById("texto");

const btnMas = document.getElementById("btnMas");
const btnMenos = document.getElementById("btnMenos");
const btnReiniciar = document.getElementById("btnReiniciar");


btnMas.addEventListener("click", () => {
  if (numero < 10) {
    numero++;
    actualizar();
  } else {
    texto.textContent = "llegaste al limite";
  }
});


btnMenos.addEventListener("click", () => {
  if (numero > 0) {
    numero--;
    actualizar();
  }

  if (numero === 0) {
    texto.textContent = "Vuelve a empezar";
  }
});


btnReiniciar.addEventListener("click", () => {
  numero = 0;
  actualizar();
  texto.textContent = "";
});


function actualizar() {
  pantalla.textContent = numero;

  
  if (numero === 10) {
    pantalla.style.color = "yellow";
  } else if (numero === 0) {
    pantalla.style.color = "white";
  } else {
    pantalla.style.color = "lightgreen";
  }
}