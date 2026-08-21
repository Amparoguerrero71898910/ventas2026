/* =========================
   MENÚ RESPONSIVE
========================= */

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if (navMenu.classList.contains("active")) {

        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");

    } else {

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    }

});


/* Cerrar menú al seleccionar una opción */

document.querySelectorAll("#navMenu a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

        const icon = menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


/* =========================
   MOSTRAR HISTORIA
========================= */

const historiaBtn = document.getElementById("historiaBtn");
const historyExtra = document.getElementById("historyExtra");

historiaBtn.addEventListener("click", () => {

    historyExtra.classList.toggle("show");

    if (historyExtra.classList.contains("show")) {

        historiaBtn.innerHTML =
            '<i class="fa-solid fa-chevron-up"></i> Ocultar historia';

        historyExtra.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    } else {

        historiaBtn.innerHTML =
            '<i class="fa-solid fa-book-open"></i> Conocer nuestra historia';

    }

});


/* =========================
   CONTADORES
========================= */

const counters = document.querySelectorAll(".counter");

let countersStarted = false;

function startCounters() {

    if (countersStarted) return;

    countersStarted = true;

    counters.forEach(counter => {

        const target = Number(counter.dataset.target);

        let current = 0;

        const increment = Math.max(
            1,
            Math.ceil(target / 80)
        );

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

}


/* Detectar cuando las estadísticas aparecen */

const statsSection = document.querySelector(".stats");

const statsObserver = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                startCounters();

            }

        });

    },
    {
        threshold: 0.4
    }
);

statsObserver.observe(statsSection);


/* =========================
   GALERÍA
========================= */

const mainImage = document.getElementById("mainImage");
const galleryCaption = document.getElementById("galleryCaption");

const thumbnails =
    document.querySelectorAll(".thumbnail");

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

let currentImage = 0;


function changeImage(index) {

    currentImage = index;

    const thumbnail = thumbnails[currentImage];

    mainImage.style.opacity = "0";

    setTimeout(() => {

        mainImage.src =
            thumbnail.dataset.image;

        galleryCaption.textContent =
            thumbnail.dataset.caption;

        mainImage.style.opacity = "1";

    }, 200);


    thumbnails.forEach(item => {

        item.classList.remove("active");

    });

    thumbnail.classList.add("active");

}


/* Miniaturas */

thumbnails.forEach((thumbnail, index) => {

    thumbnail.addEventListener("click", () => {

        changeImage(index);

    });

});


/* Siguiente */

nextBtn.addEventListener("click", () => {

    currentImage++;

    if (currentImage >= thumbnails.length) {

        currentImage = 0;

    }

    changeImage(currentImage);

});


/* Anterior */

prevBtn.addEventListener("click", () => {

    currentImage--;

    if (currentImage < 0) {

        currentImage = thumbnails.length - 1;

    }

    changeImage(currentImage);

});


/* =========================
   GALERÍA AUTOMÁTICA
========================= */

let autoGallery = setInterval(() => {

    currentImage++;

    if (currentImage >= thumbnails.length) {

        currentImage = 0;

    }

    changeImage(currentImage);

}, 5000);


/* =========================
   BOTÓN IR ARRIBA
========================= */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topBtn.classList.add("show");

    } else {

        topBtn.classList.remove("show");

    }

});


topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});


/* =========================
   ANIMACIONES AL HACER SCROLL
========================= */

const animatedElements =
    document.querySelectorAll(
        ".service-card, .value-card, .mission-card, .timeline-item"
    );


const animationObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("fade-in");

                    animationObserver.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.15
        }
    );


animatedElements.forEach(element => {

    animationObserver.observe(element);

});


/* =========================
   AÑO AUTOMÁTICO
========================= */

const currentYear =
    document.getElementById("currentYear");

currentYear.textContent =
    new Date().getFullYear();