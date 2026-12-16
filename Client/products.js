const usuarioGuardado = JSON.parse(localStorage.getItem('usuario'));

const tituloSaludo = document.querySelector('#saludo');

if (usuarioGuardado && usuarioGuardado.nombre_usuario) {
    tituloSaludo.textContent = `Bienvenido, ${usuarioGuardado.nombre_usuario}!`;
}