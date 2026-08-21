/* =========================================
   MENÚ RESPONSIVE
========================================= */

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("active");

});


/* Cerrar menú al seleccionar una opción */

document.querySelectorAll(".navbar a").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

    });

});


/* =========================================
   CONTADORES ANIMADOS
========================================= */

const counters = document.querySelectorAll(".counter");

const animateCounters = () => {

    counters.forEach(counter => {

        const target = Number(counter.dataset.target);

        let current = 0;

        const increment = Math.ceil(target / 80);

        const updateCounter = () => {

            current += increment;

            if (current >= target) {

                counter.textContent = target;

            } else {

                counter.textContent = current;

                requestAnimationFrame(updateCounter);

            }

        };

        updateCounter();

    });

};


/* Ejecutar cuando las estadísticas sean visibles */

const statsSection = document.querySelector(".stats");

const statsObserver = new IntersectionObserver(

    entries => {

        if (entries[0].isIntersecting) {

            animateCounters();

            statsObserver.disconnect();

        }

    },

    {
        threshold: .5
    }

);

statsObserver.observe(statsSection);


/* =========================================
   FILTRO DE GALERÍA
========================================= */

const filters = document.querySelectorAll(".filter");
const galleryItems = document.querySelectorAll(".gallery-item");

filters.forEach(filter => {

    filter.addEventListener("click", () => {

        filters.forEach(btn => {
            btn.classList.remove("active");
        });

        filter.classList.add("active");

        const category = filter.dataset.filter;

        galleryItems.forEach(item => {

            if (
                category === "all" ||
                item.dataset.category === category
            ) {

                item.style.display = "block";

                setTimeout(() => {
                    item.style.opacity = "1";
                }, 50);

            } else {

                item.style.opacity = "0";

                setTimeout(() => {
                    item.style.display = "none";
                }, 250);

            }

        });

    });

});


/* =========================================
   MODAL DE GALERÍA
========================================= */

const modal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");
const closeModal = document.getElementById("closeModal");
const modalPrev = document.getElementById("modalPrev");
const modalNext = document.getElementById("modalNext");

let currentIndex = 0;

const visibleImages = () => {

    return [...galleryItems].filter(
        item => item.style.display !== "none"
    );

};


galleryItems.forEach(item => {

    item.addEventListener("click", () => {

        const images = visibleImages();

        currentIndex = images.indexOf(item);

        modalImage.src =
            item.querySelector("img").src;

        modal.classList.add("show");

    });

});


closeModal.addEventListener("click", () => {

    modal.classList.remove("show");

});


modal.addEventListener("click", event => {

    if (event.target === modal) {

        modal.classList.remove("show");

    }

});


/* Imagen anterior */

modalPrev.addEventListener("click", event => {

    event.stopPropagation();

    const images = visibleImages();

    if (images.length === 0) return;

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    modalImage.src =
        images[currentIndex].querySelector("img").src;

});


/* Imagen siguiente */

modalNext.addEventListener("click", event => {

    event.stopPropagation();

    const images = visibleImages();

    if (images.length === 0) return;

    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    modalImage.src =
        images[currentIndex].querySelector("img").src;

});


/* =========================================
   TECLADO PARA LA GALERÍA
========================================= */

document.addEventListener("keydown", event => {

    if (!modal.classList.contains("show")) {
        return;
    }

    if (event.key === "Escape") {

        modal.classList.remove("show");

    }

    if (event.key === "ArrowRight") {

        modalNext.click();

    }

    if (event.key === "ArrowLeft") {

        modalPrev.click();

    }

});


/* =========================================
   FORMULARIO
========================================= */

const contactForm =
    document.getElementById("contactForm");

contactForm.addEventListener("submit", event => {

    event.preventDefault();

    const nombre =
        document.getElementById("nombre").value;

    const servicio =
        document.getElementById("servicio").value;

    if (!servicio) {

        alert("Por favor seleccione un servicio.");

        return;

    }

    alert(
        `Gracias ${nombre}. Hemos recibido tu consulta sobre: ${servicio}.`
    );

    contactForm.reset();

});


/* =========================================
   BOTONES DE VIDEOS
========================================= */

const watchButtons =
    document.querySelectorAll(".watch-btn");

watchButtons.forEach(button => {

    button.addEventListener("click", () => {

        alert(
            "Aquí puedes colocar el enlace de tu video instructivo de YouTube."
        );

    });

});


/* =========================================
   EFECTO DE APARICIÓN
========================================= */

const elements =
    document.querySelectorAll(
        ".service-card, .info-card, .gallery-item, .video-card, .step"
    );


const animationObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";

                }

            });

        },

        {
            threshold: .15
        }

    );


elements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform = "translateY(30px)";

    element.style.transition =
        "opacity .6s ease, transform .6s ease";

    animationObserver.observe(element);

});