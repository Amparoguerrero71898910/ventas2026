/* =========================================
   MENÚ RESPONSIVE
========================================= */

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("active");

});


/* =========================================
   CERRAR MENÚ AL HACER CLICK
========================================= */

const enlaces = document.querySelectorAll(".navbar a");

enlaces.forEach(enlace => {

    enlace.addEventListener("click", () => {

        navbar.classList.remove("active");

    });

});


/* =========================================
   CONTADOR DE PARTICIPANTES
========================================= */

const contador = document.getElementById("contador");

let numeroActual = 0;

const meta = 1000;

const velocidad = 10;

const aumentarContador = () => {

    if (numeroActual < meta) {

        numeroActual += 10;

        if (numeroActual > meta) {
            numeroActual = meta;
        }

        contador.textContent =
            numeroActual.toLocaleString("es-PE");

        setTimeout(aumentarContador, velocidad);
    }

};

aumentarContador();


/* =========================================
   CONTADORES DE ESTADÍSTICAS
========================================= */

const estadisticas =
    document.querySelectorAll("[data-target]");

let estadisticasIniciadas = false;

function iniciarEstadisticas() {

    if (estadisticasIniciadas) return;

    const posicion =
        document.querySelector(".stats")
        .getBoundingClientRect().top;

    const pantalla =
        window.innerHeight;

    if (posicion < pantalla) {

        estadisticasIniciadas = true;

        estadisticas.forEach(elemento => {

            const objetivo =
                Number(elemento.dataset.target);

            let actual = 0;

            const incremento =
                Math.max(1, Math.ceil(objetivo / 50));

            const animacion = () => {

                actual += incremento;

                if (actual >= objetivo) {

                    actual = objetivo;

                } else {

                    requestAnimationFrame(animacion);

                }

                elemento.textContent =
                    actual.toLocaleString("es-PE");

            };

            animacion();

        });

    }

}

window.addEventListener(
    "scroll",
    iniciarEstadisticas
);

iniciarEstadisticas();


/* =========================================
   EVENTOS DE CAPACITACIÓN
========================================= */

function mostrarEvento(nombreEvento) {

    alert(
        "¡Excelente elección!\n\n" +
        "Has seleccionado:\n" +
        nombreEvento +
        "\n\n" +
        "Próximamente podrás completar " +
        "tu inscripción."
    );

}


/* =========================================
   FORMULARIO
========================================= */

const formulario =
    document.getElementById("contactForm");

formulario.addEventListener("submit", function (evento) {

    evento.preventDefault();

    const nombre =
        document.getElementById("nombre").value;

    const curso =
        document.getElementById("curso").value;

    alert(
        "¡Solicitud enviada correctamente!\n\n" +
        "Gracias, " + nombre + ".\n" +
        "Has solicitado información sobre: " +
        curso + "."
    );

    formulario.reset();

});


/* =========================================
   ANIMACIÓN DE APARICIÓN
========================================= */

const elementos =
    document.querySelectorAll(
        ".course-card, .gallery-item, .agenda-item"
    );

const observador =
    new IntersectionObserver(
        (entradas) => {

            entradas.forEach(entrada => {

                if (entrada.isIntersecting) {

                    entrada.target.classList.add(
                        "visible"
                    );

                    observador.unobserve(
                        entrada.target
                    );

                }

            });

        },
        {
            threshold: 0.15
        }
    );


elementos.forEach(elemento => {

    elemento.classList.add("reveal");

    observador.observe(elemento);

});


/* =========================================
   EFECTO SUAVE PARA EL LOGO
========================================= */

const logo =
    document.querySelector(".logo");

logo.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});