
document.addEventListener("DOMContentLoaded", () => {

    // 1. SCROLL REVEAL ANIMATION
    const revealElements = document.querySelectorAll(
        "section, .skill-item, .management-card, .strength-item, .gallery-item, .contact-card"
    );

    revealElements.forEach((element) => {
        element.classList.add("reveal");
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach((element) => {
        observer.observe(element);
    });


    // 2. STAGGER ANIMATION
    const cards = document.querySelectorAll(
        ".management-card, .strength-item, .skill-item"
    );

    cards.forEach((card, index) => {
        card.style.transitionDelay = `${(index % 4) * 0.12}s`;
    });


    // 3. PAGE TRANSITION
    document.body.classList.add("page-loaded");

    const pageLinks = document.querySelectorAll("a[href]");

    pageLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            const url = new URL(link.href, window.location.href);

            if (
                url.origin !== window.location.origin ||
                url.pathname === window.location.pathname ||
                link.target === "_blank" ||
                link.hasAttribute("download") ||
                link.getAttribute("href").startsWith("#")
            ) {
                return;
            }

            event.preventDefault();

            document.body.classList.add("page-exit");

            setTimeout(() => {
                window.location.href = url.href;
            }, 350);
        });
    });

});
