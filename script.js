
/* =========================================
   HIDDEN EXTRAS PAGE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const trigger = document.getElementById("secret-trigger");

    if (!trigger) return;

    trigger.addEventListener("click", (event) => {

        if (event.altKey) {
            event.preventDefault();
            window.location.href = "extras.html";
        }

    });

});



/* =========================================
   LEGACY MOBILE NAVIGATION
========================================= */

function toggleNav() {
    const nav = document.getElementById("myNavbar");

    if (nav) {
        nav.classList.toggle("responsive");
    }
}


/* =========================================
   LEGACY ABSTRACT TOGGLE
========================================= */

function visib(id) {
    const element = document.getElementById(id);

    if (element) {
        element.style.display =
            element.style.display === "block"
                ? "none"
                : "block";
    }
}


/* =========================================
   ACTIVE NAVIGATION LINK
========================================= */

function setActiveNavLink() {

    const navLinks = document.querySelectorAll(".nav-link");

    const currentPath =
        window.location.pathname.split("/").pop()
        || "index.html";

    navLinks.forEach(link => {

        const href = link.getAttribute("href");

        if (!href) return;

        const linkPath =
            new URL(href, window.location.href)
                .pathname.split("/").pop()
            || "index.html";

        link.classList.toggle(
            "active",
            linkPath === currentPath
        );

    });

}


/* =========================================
   HIDDEN EXTRAS SHORTCUT
========================================= */

function setupSecretLink() {

    const trigger =
        document.getElementById("secret-trigger");

    if (!trigger) return;

    if (trigger.dataset.secretInitialized === "true") {
        return;
    }

    trigger.dataset.secretInitialized = "true";

    trigger.addEventListener("click", event => {

        if (event.altKey) {

            event.preventDefault();

            window.location.href = "extras.html";

        }

    });

}


/* =========================================
   INITIALIZATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // Initialize static navigation on new pages.
    setupSecretLink();

    // Support older pages using navbar.html.
    const placeholder =
        document.getElementById("navbar-placeholder");

    if (!placeholder) return;

    fetch("navbar.html")

        .then(response => {

            if (!response.ok) {
                throw new Error("Unable to load navbar");
            }

            return response.text();

        })

        .then(data => {

            placeholder.innerHTML = data;

            setActiveNavLink();

            setupSecretLink();

        })

        .catch(error => {

            console.error(
                "Error loading navbar:",
                error
            );

        });

});
