// CREATE PARTICLE BACKGROUND

const particleCanvas = document.createElement("canvas");

particleCanvas.id = "particle-canvas";

document.body.prepend(particleCanvas);

const ctx = particleCanvas.getContext("2d");

particleCanvas.style.position = "fixed";
particleCanvas.style.top = "0";
particleCanvas.style.left = "0";
particleCanvas.style.width = "100%";
particleCanvas.style.height = "100%";
particleCanvas.style.pointerEvents = "none";
particleCanvas.style.zIndex = "0";

let particles = [];

function resizeCanvas() {
    particleCanvas.width = window.innerWidth;
    particleCanvas.height = window.innerHeight;
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

class Particle {

    constructor() {
        this.x = Math.random() * particleCanvas.width;
        this.  y = Math.random() * particleCanvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.opacity = Math.random();
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > particleCanvas.width) {
            this.speedX *= -1;
        }

        if (this.y < 0 || this.y > particleCanvas.height) {
            this.speedY *= -1;
        }
    }

    draw() {
        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `rgba(0, 238, 255, ${this.opacity})`;
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#00eeff";
        ctx.fill();
    }
}

function createParticles() {

    particles = [];

    for (let i = 0; i < 90; i++) {
        particles.push(new Particle());
    }
}

function animateParticles() {

    ctx.clearRect(
        0,
        0,
        particleCanvas.width,
        particleCanvas.height
    );

    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });

    requestAnimationFrame(animateParticles);
}

createParticles();
animateParticles();/* =================================
   INTERACTIVE 3D CARD EFFECT
================================= */

const interactiveCards = document.querySelectorAll(
    ".skill-card, .project-card, .certificate-card"
);

interactiveCards.forEach(card => {

    card.style.transformStyle = "preserve-3d";
    card.style.transition = "transform 0.2s ease";

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (centerY - y) / 15;
        const rotateY = (x - centerX) / 15;

        card.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0)";

    });

});
document.addEventListener("mousemove", (e) => {
    document.body.style.setProperty("--mouse-x", `${e.clientX}px`);
    document.body.style.setProperty("--mouse-y", `${e.clientY}px`);
});
document.querySelectorAll(
    ".project-card, .skill-card, .certificate-card"
).forEach(card => {

    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (centerY - y) / 15;
        const rotateY = (x - centerX) / 15;

        card.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0) scale(1)";
    });

});
// ACTIVE NAVIGATION HIGHLIGHT

const navLinks = document.querySelectorAll(".nav-links a");

const sections = document.querySelectorAll(
    "section[id]"
);

const sectionObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                navLinks.forEach(link => {
                    link.classList.remove("active");
                });

                const activeLink = document.querySelector(
                    `.nav-links a[href="#${entry.target.id}"]`
                );

                if (activeLink) {
                    activeLink.classList.add("active");
                }
            }

        });

    },
    {
        rootMargin: "-35% 0px -55% 0px"
    }
);

sections.forEach(section => {
    sectionObserver.observe(section);
});
// =================================
// SCROLL REVEAL ANIMATION
// =================================

const revealElements = document.querySelectorAll(
    'section, .certificate-card, .skill-card'
);

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add('reveal-active');

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {

    element.classList.add('reveal');

    revealObserver.observe(element);

});
