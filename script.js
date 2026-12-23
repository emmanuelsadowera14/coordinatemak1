
// ===============================
// MOBILE NAVIGATION
// ===============================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if (navLinks.classList.contains("active")) {
        icon.classList.replace("fa-bars", "fa-xmark");
    } else {
        icon.classList.replace("fa-xmark", "fa-bars");
    }

});


// Close mobile menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        const icon = menuBtn.querySelector("i");

        icon.classList.replace("fa-xmark", "fa-bars");

    });

});


// ===============================
// DARK MODE
// ===============================

const themeToggle = document.getElementById("themeToggle");

const themeIcon = themeToggle.querySelector("i");

function setTheme(dark) {

    document.body.classList.toggle("dark-mode", dark);

    themeIcon.className = dark
        ? "fas fa-sun"
        : "fas fa-moon";

    themeToggle.setAttribute(
        "aria-label",
        dark ? "Switch to light mode" : "Switch to dark mode"
    );

    localStorage.setItem("coordinateTheme", dark ? "dark" : "light");

}


// Load saved theme

const savedTheme = localStorage.getItem("coordinateTheme");

setTheme(savedTheme === "dark");


themeToggle.addEventListener("click", () => {

    const isDark = !document.body.classList.contains("dark-mode");

    setTheme(isDark);

});


// ===============================
// SCROLL REVEAL ANIMATIONS
// ===============================

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


revealElements.forEach(element => {

    observer.observe(element);

});


// ===============================
// CONTACT FORM
// WHATSAPP INTEGRATION
// ===============================

const contactForm = document.getElementById("contactForm");

// Replace with the actual WhatsApp number.
// Use country code and number without + or spaces.

const whatsappNumber = "263XXXXXXXXX";

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {

        alert("Please complete all fields.");

        return;

    }

    const whatsappMessage =

        "Hello COORDINATEMAK!\n\n" +

        "I would like to make an enquiry.\n\n" +

        "Name: " + name + "\n" +

        "Email: " + email + "\n" +

        "Subject: " + subject + "\n\n" +

        "Project Details:\n" + message;


    const whatsappURL =

        "https://wa.me/" +

        whatsappNumber +

        "?text=" +

        encodeURIComponent(whatsappMessage);


    window.open(whatsappURL, "_blank", "noopener,noreferrer");

});


// ===============================
// AUTOMATIC COPYRIGHT YEAR
// ===============================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ===============================
// HEADER SHADOW ON SCROLL
// ===============================

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.boxShadow =
            "0 5px 25px rgba(0,0,0,.15)";

    } else {

        header.style.boxShadow =
            "0 2px 15px rgba(0,0,0,.08)";

    }

});
