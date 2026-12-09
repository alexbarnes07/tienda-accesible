// Olivar de la Sierra · Práctica UD3 · Esqueleto

var totalCarrito = 0;

// Añade un producto al carrito y actualiza el contador
function anadir(nombre) {
  totalCarrito = totalCarrito + 1;
  document.getElementById('carrito').textContent = totalCarrito;
}

// Valida el formulario de contacto
function enviar() {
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
