// Seleccionar el enlace de contacto
let boton = document.getElementById("contactar");

// Datos de WhatsApp
let telefono = "5491134174207";
let mensaje = "Hola, vengo de la página web, quisiera realizar una consulta.";

// Construir la URL
let url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;

// Configurar el enlace
boton.href = url;
boton.target = "_blank";
boton.rel = "noopener noreferrer";


// Mostrar la página cuando termine de cargar
window.addEventListener("load", () => {
    document.documentElement.classList.add("loaded");
});