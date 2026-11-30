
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
