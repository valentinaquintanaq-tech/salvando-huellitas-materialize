document.addEventListener('DOMContentLoaded', function () {
  // Inicializar menú lateral móvil de Materialize
  const sidenavElems = document.querySelectorAll('.sidenav');
  M.Sidenav.init(sidenavElems);

  // Rellenar mascota al hacer clic en "Solicitar adopción"
  const botonesAdoptar = document.querySelectorAll('.btn-adoptar');
  const inputMascota = document.getElementById('mascota');

  botonesAdoptar.forEach(function (boton) {
    boton.addEventListener('click', function () {
      const nombreMascota = boton.getAttribute('data-mascota');
      if (inputMascota && nombreMascota) {
        inputMascota.value = nombreMascota;
        M.updateTextFields();
      }
    });
  });

  // Confirmación al enviar el formulario
  const formulario = document.getElementById('form-contacto');
  if (formulario) {
    formulario.addEventListener('submit', function (evento) {
      evento.preventDefault();
      const nombre = document.getElementById('nombre').value;
      M.toast({
        html: '¡Gracias ' + nombre + '! Tu solicitud fue registrada correctamente.',
        classes: 'pink darken-2 rounded'
      });
      formulario.reset();
    });
  }
});