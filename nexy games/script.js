/* =========================
   NEXY GAMES - JAVASCRIPT
========================= */


/* 1. PAGE LOADER */

window.addEventListener("load", function () {
    document.body.classList.add("loaded");
});


/* 2. SCROLL REVEAL ANIMATION */

const revealElements = document.querySelectorAll(
    ".game-card, .news-card, .stat-box, .review-box, .about-content"
);

const revealObserver = new IntersectionObserver(
    function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

revealElements.forEach(function (element) {
    element.classList.add("reveal");
    revealObserver.observe(element);
});


/* 3. GAME CARD 3D TILT EFFECT */

const gameCards = document.querySelectorAll(".game-card");

gameCards.forEach(function (card) {

    card.addEventListener("mousemove", function (event) {

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (centerY - y) / 15;
        const rotateY = (x - centerX) / 15;

        card.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;

    });

    card.addEventListener("mouseleave", function () {

        card.style.transform =
            "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";

    });

});


/* 4. GAME EXPLORE BUTTON */

function playGame(gameName) {

    alert(
        "Welcome to NEXY GAMES!\n\nYou selected: " +
        gameName +
        "\n\nGame details coming soon!"
    );

}


/* 5. CONTACT FORM */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = contactForm.querySelector(
            'input[type="text"]'
        ).value.trim();

        const email = contactForm.querySelector(
            'input[type="email"]'
        ).value.trim();

        const message = contactForm.querySelector(
            "textarea"
        ).value.trim();

        if (!name || !email || !message) {

            alert("Please fill in all fields!");

            return;

        }

        alert(
            "Thank you, " + name +
            "!\nYour message has been received in this demo."
        );

        contactForm.reset();

    });

}


/* 6. NAVBAR ACTIVE LINK */

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.forEach(function (item) {

            item.classList.remove("active");

        });

        link.classList.add("active");

    });

});


/* 7. BUTTON CLICK ANIMATION */

const buttons = document.querySelectorAll(
    ".primary-btn, .secondary-btn, .nav-btn"
);

buttons.forEach(function (button) {

    button.addEventListener("mouseenter", function () {

        button.style.transition = "0.3s ease";

    });

});


/* 8. BACK TO TOP */

const backToTop = document.createElement("button");

backToTop.innerHTML = "↑";

backToTop.setAttribute("aria-label", "Back to top");

backToTop.style.cssText = `
    position: fixed;
    bottom: 25px;
    right: 25px;
    width: 45px;
    height: 45px;
    border: none;
    border-radius: 50%;
    background: linear-gradient(135deg, #9333ea, #2563eb);
    color: white;
    font-size: 25px;
    cursor: pointer;
    display: none;
    z-index: 999;
    box-shadow: 0 0 20px #9333ea88;
`;

document.body.appendChild(backToTop);

window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {

        backToTop.style.display = "block";

    } else {

        backToTop.style.display = "none";

    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});