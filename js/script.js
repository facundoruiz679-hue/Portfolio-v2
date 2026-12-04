// ==========================
// MENÚ HAMBURGUESA
// ==========================

// Seleccionamos el botón del menú.
const botonMenu = document.querySelector(".menu-toggle");

// Seleccionamos el menú de navegación.
const menu = document.querySelector("nav");

// Cuando el usuario hace clic en el botón...
botonMenu.addEventListener("click", function () {

    // Agregamos o quitamos la clase "activo".
    menu.classList.toggle("activo");

    // Actualizamos aria-expanded para accesibilidad.
    const abierto = menu.classList.contains("activo");
    botonMenu.setAttribute("aria-expanded", abierto);
    
});

// ==========================
// MODO OSCURO
// ==========================
const botonTema = document.getElementById("boton-tema");
const iconoTema = botonTema.querySelector("i");

function aplicarTema(oscuro) {
    document.body.classList.toggle("modo-oscuro", oscuro);
    iconoTema.className = oscuro ? "fa-solid fa-sun" : "fa-solid fa-moon";
    botonTema.setAttribute(
        "aria-label",
        oscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
    );
}

// Al cargar: usar lo guardado, o la preferencia del sistema
const guardado = localStorage.getItem("tema");
const prefiereOscuro = window.matchMedia("(prefers-color-scheme: dark)").matches;
aplicarTema(guardado ? guardado === "oscuro" : prefiereOscuro);

botonTema.addEventListener("click", function () {
    const oscuro = !document.body.classList.contains("modo-oscuro");
    aplicarTema(oscuro);
    localStorage.setItem("tema", oscuro ? "oscuro" : "claro");
});

// Verificamos si el navegador admite Service Workers
if ("serviceWorker" in navigator) {

    // Esperamos a que la página termine de cargar
    window.addEventListener("load", () => {

        // Registramos el Service Worker
        navigator.serviceWorker.register("./sw.js")

            // Si se registra correctamente
            .then((registro) => {
                console.log("Service Worker registrado correctamente");
                console.log(registro);
            })

            // Si ocurre algún error
            .catch((error) => {
                console.error("Error al registrar el Service Worker:", error);
            });
    });
}