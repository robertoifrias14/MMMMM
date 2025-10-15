function validarCedula() {
  let cedula = document.getElementById("cedula").value.trim();
  cedula = cedula.replace(/[-\s]/g, ""); 

  if (cedula.length < 2 || isNaN(cedula)) {
    mostrarResultado("CÉDULA ES INCORRECTA (formato inválido)", false);
    return;
  }

  let digitos = cedula.split("").map(Number);
  let verificador = digitos.pop(); 
  let suma = 0;
  let alternar = true;

for (let i = digitos.length - 1; i >= 0; i--) {
    let n = digitos[i];
    if (alternar) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    suma += n;
    alternar = !alternar;
  }

  let digitoCalculado = (10 - (suma % 10)) % 10;

  if (digitoCalculado === verificador) {
    mostrarResultado("LA CÉDULA ES CORRECTA", true);
  } else {
    mostrarResultado("LA CÉDULA ES INCORRECTA", false);
  }
}

function mostrarResultado(mensaje, esCorrecta) {
  const div = document.getElementById("resultado");
  div.textContent = mensaje;
  div.className = esCorrecta ? "correcta" : "incorrecta";
}