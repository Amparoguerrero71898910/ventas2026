/* =====================================================
   MENÚ RESPONSIVE
===================================================== */

const btnMenu = document.getElementById("btnMenu");
const menuPrincipal = document.getElementById("menuPrincipal");

btnMenu.addEventListener("click", () => {

    menuPrincipal.classList.toggle("mostrar");

    const icono = btnMenu.querySelector("i");

    if (menuPrincipal.classList.contains("mostrar")) {
        icono.classList.remove("fa-bars");
        icono.classList.add("fa-xmark");
    } else {
        icono.classList.remove("fa-xmark");
        icono.classList.add("fa-bars");
    }

});


/* =====================================================
   CERRAR MENÚ AL SELECCIONAR UNA OPCIÓN
===================================================== */

document.querySelectorAll("#menuPrincipal a").forEach(enlace => {

    enlace.addEventListener("click", () => {

        menuPrincipal.classList.remove("mostrar");

        const icono = btnMenu.querySelector("i");

        icono.classList.remove("fa-xmark");
        icono.classList.add("fa-bars");

    });

});


/* =====================================================
   ÁLBUM DE IMÁGENES
===================================================== */

const fotos = [

    {
        imagen:
            "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80",
        titulo: "Tecnología y componentes electrónicos",
        categoria: "computacion"
    },

    {
        imagen:
            "https://images.unsplash.com/photo-1591238372338-22d30c883a86?auto=format&fit=crop&w=1000&q=80",
        titulo: "Mantenimiento de equipos de cómputo",
        categoria: "mantenimiento"
    },

    {
        imagen:
            "https://images.unsplash.com/photo-1581091870622-3c7e5c5d6f3e?auto=format&fit=crop&w=1000&q=80",
        titulo: "Trabajo práctico con computadoras",
        categoria: "mantenimiento"
    },

    {
        imagen:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
        titulo: "Análisis de información y datos",
        categoria: "ia"
    },

    {
        imagen:
            "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1000&q=80",
        titulo: "Trabajo colaborativo y tecnología",
        categoria: "computacion"
    },

    {
        imagen:
            "https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&w=1000&q=80",
        titulo: "Programación y desarrollo tecnológico",
        categoria: "computacion"
    },

    {
        imagen:
            "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80",
        titulo: "Infraestructura y redes",
        categoria: "redes"
    },

    {
        imagen:
            "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=80",
        titulo: "Capacitación tecnológica",
        categoria: "ia"
    },

    {
        imagen:
            "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=1000&q=80",
        titulo: "Equipos y tecnología",
        categoria: "mantenimiento"
    },

    {
        imagen:
            "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80",
        titulo: "Configuración de redes informáticas",
        categoria: "redes"
    },

    {
        imagen:
            "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80",
        titulo: "Aprendizaje colaborativo",
        categoria: "computacion"
    },

    {
        imagen:
            "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1000&q=80",
        titulo: "Inteligencia Artificial",
        categoria: "ia"
    }

];


const galeria = document.getElementById("galeriaFotos");


/* =====================================================
   MOSTRAR GALERÍA
===================================================== */

function mostrarGaleria(categoria = "todos") {

    galeria.innerHTML = "";

    const fotosFiltradas = categoria === "todos"
        ? fotos
        : fotos.filter(foto => foto.categoria === categoria);


    fotosFiltradas.forEach((foto, indice) => {

        const elemento = document.createElement("div");

        elemento.className = "foto";

        elemento.innerHTML = `

            <img
                src="${foto.imagen}"
                alt="${foto.titulo}"
                loading="lazy"
            >

            <div class="foto-overlay">

                <h3>
                    ${foto.titulo}
                </h3>

            </div>

        `;

        elemento.addEventListener("click", () => {

            abrirModal(
                fotos.indexOf(foto)
            );

        });

        galeria.appendChild(elemento);

    });

}


/* Mostrar todas las imágenes al cargar */

mostrarGaleria();


/* =====================================================
   FILTROS
===================================================== */

const filtros = document.querySelectorAll(".filtro");

filtros.forEach(filtro => {

    filtro.addEventListener("click", () => {

        filtros.forEach(item => {
            item.classList.remove("activo");
        });

        filtro.classList.add("activo");

        const categoria =
            filtro.getAttribute("data-categoria");

        mostrarGaleria(categoria);

    });

});


/* =====================================================
   MODAL
===================================================== */

const modal =
    document.getElementById("modalImagen");

const imagenModal =
    document.getElementById("imagenModal");

const tituloModal =
    document.getElementById("tituloModal");

const cerrarModal =
    document.getElementById("cerrarModal");

const imagenAnterior =
    document.getElementById("imagenAnterior");

const imagenSiguiente =
    document.getElementById("imagenSiguiente");


let indiceActual = 0;


function abrirModal(indice) {

    indiceActual = indice;

    actualizarModal();

    modal.classList.add("mostrar");

    document.body.style.overflow = "hidden";

}


function actualizarModal() {

    imagenModal.src =
        fotos[indiceActual].imagen;

    imagenModal.alt =
        fotos[indiceActual].titulo;

    tituloModal.textContent =
        fotos[indiceActual].titulo;

}


function cerrarVentana() {

    modal.classList.remove("mostrar");

    document.body.style.overflow = "";

}


cerrarModal.addEventListener(
    "click",
    cerrarVentana
);


imagenSiguiente.addEventListener(
    "click",
    () => {

        indiceActual++;

        if (indiceActual >= fotos.length) {
            indiceActual = 0;
        }

        actualizarModal();

    }
);


imagenAnterior.addEventListener(
    "click",
    () => {

        indiceActual--;

        if (indiceActual < 0) {
            indiceActual = fotos.length - 1;
        }

        actualizarModal();

    }
);


/* Cerrar haciendo clic fuera de la imagen */

modal.addEventListener("click", (evento) => {

    if (evento.target === modal) {
        cerrarVentana();
    }

});


/* =====================================================
   NAVEGACIÓN CON TECLADO
===================================================== */

document.addEventListener("keydown", (evento) => {

    if (!modal.classList.contains("mostrar")) {
        return;
    }

    if (evento.key === "Escape") {
        cerrarVentana();
    }

    if (evento.key === "ArrowRight") {

        indiceActual++;

        if (indiceActual >= fotos.length) {
            indiceActual = 0;
        }

        actualizarModal();

    }

    if (evento.key === "ArrowLeft") {

        indiceActual--;

        if (indiceActual < 0) {
            indiceActual = fotos.length - 1;
        }

        actualizarModal();

    }

});


/* =====================================================
   INFORMACIÓN DE LOS CURSOS
===================================================== */

function mostrarCurso(nombreCurso) {

    const mensajes = {

        "Tecnologías de la Información":
            "Curso orientado a fundamentos de informática, sistemas operativos, internet, seguridad digital y herramientas tecnológicas.",

        "Mantenimiento de Equipos de Cómputo":
            "Aprenderás mantenimiento preventivo, diagnóstico de fallas, limpieza, optimización y ensamblaje de computadoras.",

        "Ofimática con Inteligencia Artificial":
            "Aprenderás a utilizar herramientas de Word, Excel, PowerPoint y soluciones de Inteligencia Artificial para mejorar tu productividad.",

        "Redes y Soporte Técnico":
            "Curso enfocado en redes LAN, configuración de dispositivos, conectividad y soporte técnico."

    };

    alert(
        nombreCurso +
        "\n\n" +
        mensajes[nombreCurso]
    );

}


/* =====================================================
   FORMULARIO DE CONTACTO
===================================================== */

const formulario =
    document.getElementById("formularioContacto");


formulario.addEventListener("submit", (evento) => {

    evento.preventDefault();

    const nombre =
        document.getElementById("nombre").value;

    const curso =
        document.getElementById("curso").value;

    if (!curso) {

        alert(
            "Por favor selecciona un curso."
        );

        return;

    }

    alert(
        `¡Gracias, ${nombre}!\n\n` +
        `Hemos recibido tu consulta sobre:\n` +
        `${curso}\n\n` +
        `Pronto nos pondremos en contacto contigo.`
    );

    formulario.reset();

});


/* =====================================================
   ANIMACIÓN AL HACER SCROLL
===================================================== */

const elementos =
    document.querySelectorAll(
        ".curso, .servicio, .foto, .estadistica"
    );


const observador =
    new IntersectionObserver(
        (entradas) => {

            entradas.forEach(entrada => {

                if (entrada.isIntersecting) {

                    entrada.target.style.opacity = "1";
                    entrada.target.style.transform =
                        "translateY(0)";

                }

            });

        },
        {
            threshold: 0.1
        }
    );


elementos.forEach(elemento => {

    elemento.style.opacity = "0";
    elemento.style.transform = "translateY(25px)";
    elemento.style.transition =
        "opacity .6s ease, transform .6s ease";

    observador.observe(elemento);

});