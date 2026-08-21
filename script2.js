/* =========================================
   MENÚ RESPONSIVE
========================================= */

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("show");

    const icon = menuBtn.querySelector("i");

    if (navbar.classList.contains("show")) {

        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");

    } else {

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    }

});


/* =========================================
   CERRAR MENÚ AL HACER CLICK
========================================= */

document.querySelectorAll(".navbar a").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("show");

        const icon = menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


/* =========================================
   FILTRO DE SERVICIOS
========================================= */

const filters = document.querySelectorAll(".filter");
const services = document.querySelectorAll(".service-card");

filters.forEach(filter => {

    filter.addEventListener("click", () => {

        filters.forEach(btn => {
            btn.classList.remove("active");
        });

        filter.classList.add("active");

        const category = filter.dataset.filter;

        services.forEach(service => {

            const serviceCategory =
                service.dataset.category;

            if (
                category === "todos" ||
                serviceCategory === category
            ) {

                service.classList.remove("hide");

            } else {

                service.classList.add("hide");

            }

        });

    });

});


/* =========================================
   MODAL DE SERVICIOS
========================================= */

const modal =
    document.getElementById("serviceModal");

const modalTitle =
    document.getElementById("modalTitle");

const closeModal =
    document.getElementById("closeModal");

const modalContact =
    document.getElementById("modalContact");


function mostrarServicio(nombre) {

    modalTitle.textContent = nombre;

    modal.classList.add("show");

    document.body.style.overflow = "hidden";

}


function cerrarModal() {

    modal.classList.remove("show");

    document.body.style.overflow = "auto";

}


closeModal.addEventListener(
    "click",
    cerrarModal
);


modal.addEventListener("click", (event) => {

    if (event.target === modal) {

        cerrarModal();

    }

});


modalContact.addEventListener("click", () => {

    cerrarModal();

});


/* =========================================
   FORMULARIO
========================================= */

const contactForm =
    document.getElementById("contactForm");

contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const nombre =
        document.getElementById("nombre").value.trim();

    const servicio =
        document.getElementById("servicio").value;

    if (!nombre || !servicio) {

        alert(
            "Por favor completa los campos obligatorios."
        );

        return;

    }

    alert(
        `¡Gracias, ${nombre}! Hemos recibido tu solicitud de ${servicio}.`
    );

    contactForm.reset();

});


/* =========================================
   ANIMACIÓN AL HACER SCROLL
========================================= */

const observer =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                }

            });

        },
        {
            threshold: 0.15
        }
    );


document
    .querySelectorAll(
        ".service-card, .process-card, .gallery-item, .contact-item"
    )
    .forEach(element => {

        element.style.opacity = "0";
        element.style.transform = "translateY(25px)";
        element.style.transition =
            "opacity .6s ease, transform .6s ease";

        observer.observe(element);

    });


/* =========================================
   CLASE VISIBLE
========================================= */

const style = document.createElement("style");

style.textContent = `

    .service-card.visible,
    .process-card.visible,
    .gallery-item.visible,
    .contact-item.visible {

        opacity: 1 !important;

        transform: translateY(0) !important;

    }

`;

document.head.appendChild(style);


/* =========================================
   AÑO AUTOMÁTICO
========================================= */

console.log(
    "RedTech Soluciones - Página cargada correctamente."
);