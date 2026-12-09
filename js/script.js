/*
 * Realizado por: A.Barnes
 * 09/12/2026 // 20:24
 */
// Olivar de la Sierra · Práctica UD3 · Lógica accesible

var totalCarrito = 0;

// Añade un producto al carrito y actualiza el contador
function anadir(nombre) {
  totalCarrito = totalCarrito + 1;
  document.getElementById('carrito').textContent = totalCarrito;
}

// Valida el formulario de contacto
function enviar(evento) {
  if (evento) {
    evento.preventDefault();
  }
  var nombre = document.getElementById('nombre');
  var correo = document.getElementById('correo');
  var campos = [nombre, correo];
  var correcto = true;

  for (var i = 0; i < campos.length; i++) {
    if (campos[i].value.trim() === '') {
      campos[i].style.borderColor = 'red';
      correcto = false;
    } else {
      campos[i].style.borderColor = '';
    }
  }

  if (!correcto) {
    alert('Hay errores en el formulario');
    return;
  }

  alert('Mensaje enviado');
}

var formulario = document.getElementById('formulario-contacto');
if (formulario) {
  formulario.addEventListener('submit', enviar);
}
