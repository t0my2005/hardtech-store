const formulario = document.querySelector('#form-welcome');

formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.querySelector("#name").value;

    const usuario = {
        nombre_usuario: nombre
    };

    localStorage.setItem("usuario", JSON.stringify(usuario));

    console.log("Usuario guardado: ", usuario);

    window.location.href = "products.html";
})