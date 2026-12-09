/*
 * Realizado por: A.Barnes
 * 09/12/2026 // 20:24
 */
// Olivar de la Sierra · Práctica UD3 · Lógica accesible

var totalCarrito = 0;

// Añade un producto al carrito, actualiza el contador y avisa a lectores de pantalla
function anadir(nombre) {
  totalCarrito = totalCarrito + 1;
  document.getElementById('carrito').textContent = totalCarrito;
  var aviso = document.getElementById('aviso-carrito');
  if (aviso) {
    var textoProductos = totalCarrito === 1 ? '1 producto' : totalCarrito + ' productos';
    aviso.textContent = nombre + ' añadido al carrito. Total: ' + textoProductos + '.';
  }
}

// Muestra u oculta el error accesible de un campo
function marcarError(campo, contenedorError, mensaje) {
  if (mensaje) {
    campo.classList.add('formulario__control--error');
    campo.setAttribute('aria-invalid', 'true');
    contenedorError.textContent = 'Error: ' + mensaje;
  } else {
    campo.classList.remove('formulario__control--error');
    campo.removeAttribute('aria-invalid');
    contenedorError.textContent = '';
  }
}

// Valida el formulario de contacto con mensajes concretos por campo
function enviar(evento) {
  if (evento) {
    evento.preventDefault();
  }
  var nombre = document.getElementById('nombre');
  var correo = document.getElementById('correo');
  var errorNombre = document.getElementById('error-nombre');
  var errorCorreo = document.getElementById('error-correo');
  var estado = document.getElementById('estado-formulario');
  var primerError = null;
  var errores = 0;

  if (nombre.value.trim() === '') {
    marcarError(nombre, errorNombre, 'escribe tu nombre para poder responderte.');
    primerError = nombre;
    errores++;
  } else {
    marcarError(nombre, errorNombre, '');
  }

  var valorCorreo = correo.value.trim();
  var formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (valorCorreo === '') {
    marcarError(correo, errorCorreo, 'introduce tu correo electrónico.');
    if (!primerError) primerError = correo;
    errores++;
  } else if (!formatoCorreo.test(valorCorreo)) {
    marcarError(correo, errorCorreo, 'introduce un correo válido con @ y dominio (por ejemplo, nombre@ejemplo.es).');
    if (!primerError) primerError = correo;
    errores++;
  } else {
    marcarError(correo, errorCorreo, '');
  }

  if (errores > 0) {
    estado.className = 'formulario__estado formulario__estado--error';
    estado.textContent = 'No se ha podido enviar el mensaje: hay ' + errores + (errores === 1 ? ' campo con error.' : ' campos con error.');
    primerError.focus();
    return;
  }

  estado.className = 'formulario__estado formulario__estado--ok';
  estado.textContent = 'Mensaje enviado correctamente. Gracias por contactar con Olivar de la Sierra.';
  evento.target.reset();
}

var formulario = document.getElementById('formulario-contacto');
if (formulario) {
  formulario.addEventListener('submit', enviar);
}

// Permite pausar o reanudar la animación del banner de avisos
var btnPausaBanner = document.getElementById('btn-pausa-banner');
var bannerAvisos = document.getElementById('banner-avisos');
if (btnPausaBanner && bannerAvisos) {
  btnPausaBanner.addEventListener('click', function () {
    var pausado = bannerAvisos.classList.toggle('banner--pausado');
    btnPausaBanner.setAttribute('aria-pressed', pausado ? 'true' : 'false');
    btnPausaBanner.textContent = pausado ? 'Reanudar avisos' : 'Pausar avisos';
  });
}
