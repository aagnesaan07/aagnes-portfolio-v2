
document.addEventListener("DOMContentLoaded", () => {

    // LOADING SCREEN

    const loader = document.getElementById("loader");

    const hideLoader = () => {
        loader?.classList.add("done");
    };

    window.addEventListener("load", () => {
        setTimeout(hideLoader, 350);
    }, { once: true });

    // Fallback so the page never stays stuck loading
    setTimeout(hideLoader, 1800);


    // CURRENT YEAR

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // MOBILE NAVIGATION

    const toggle = document.getElementById("menuToggle");
    const nav = document.getElementById("nav");

    const closeMenu = () => {
        nav?.classList.remove("open");
        toggle?.setAttribute("aria-label", "Open menu");
    };

    toggle?.addEventListener("click", () => {

        const open = nav?.classList.toggle("open");

        toggle.setAttribute(
            "aria-label",
            open ? "Close menu" : "Open menu"
        );

    });

    nav?.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });


    // SCROLL REVEAL ANIMATIONS

    const revealItems = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries, obs) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        obs.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealItems.forEach(item => {
            observer.observe(item);
        });

    } else {

        revealItems.forEach(item => {
            item.classList.add("visible");
        });

    }


    // INTERACTIVE HERO ARTWORK

    const art = document.querySelector(".hero-playground");

    if (art && window.matchMedia("(pointer:fine)").matches) {

        const shapes = art.querySelectorAll(".shape");

        art.addEventListener("pointermove", event => {

            const rect = art.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;

            shapes.forEach((shape, index) => {

                const amount = (index + 1) * 13;

                shape.style.translate =
                    `${x * amount}px ${y * amount}px`;

            });

        });

        art.addEventListener("pointerleave", () => {

            shapes.forEach(shape => {
                shape.style.translate = "0 0";
            });

        });

    }


    // SMOOTH INTERNAL NAVIGATION

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const id = link.getAttribute("href");

            const target = id && document.querySelector(id);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });

});
