/* =========================================
MOBILE MENU
========================================= */

const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

menuBtn.addEventListener("click", () => {
navLinks.classList.toggle("show");

```
if (navLinks.classList.contains("show")) {
    menuBtn.textContent = "✕";
} else {
    menuBtn.textContent = "☰";
}
```

});

/* =========================================
CLOSE MOBILE MENU WHEN LINK IS CLICKED
========================================= */

document.querySelectorAll(".nav-links a").forEach(link => {

```
link.addEventListener("click", () => {

    navLinks.classList.remove("show");

    menuBtn.textContent = "☰";

});
```

});

/* =========================================
DARK / LIGHT MODE
========================================= */

const themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", () => {

```
document.body.classList.toggle("dark");

if (document.body.classList.contains("dark")) {

    themeBtn.textContent = "☀️";

    localStorage.setItem("theme", "dark");

} else {

    themeBtn.textContent = "🌙";

    localStorage.setItem("theme", "light");

}
```

});

/* =========================================
REMEMBER THEME
========================================= */

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

```
document.body.classList.add("dark");

themeBtn.textContent = "☀️";
```

}

/* =========================================
TYPING EFFECT
========================================= */

const typingText = document.getElementById("typing-text");

const roles = [
"College Student",
"Web Developer",
"Python Programmer",
"Problem Solver"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

```
const currentRole = roles[roleIndex];

if (!deleting) {

    typingText.textContent =
        currentRole.substring(0, charIndex + 1);

    charIndex++;

    if (charIndex === currentRole.length) {

        deleting = true;

        setTimeout(typeEffect, 1500);

        return;
    }

} else {

    typingText.textContent =
        currentRole.substring(0, charIndex - 1);

    charIndex--;

    if (charIndex === 0) {

        deleting = false;

        roleIndex++;

        if (roleIndex === roles.length) {
            roleIndex = 0;
        }

    }

}

const speed = deleting ? 50 : 100;

setTimeout(typeEffect, speed);
```

}

typeEffect();

/* =========================================
ACTIVE NAVIGATION
========================================= */

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

```
let current = "";

sections.forEach(section => {

    const sectionTop = section.offsetTop - 150;

    if (window.scrollY >= sectionTop) {
        current = section.getAttribute("id");
    }

});

navItems.forEach(item => {

    item.classList.remove("active");

    if (item.getAttribute("href") === "#" + current) {
        item.classList.add("active");
    }

});
```

});

/* =========================================
BACK TO TOP
========================================= */

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {

```
if (window.scrollY > 500) {

    backToTop.classList.add("show");

} else {

    backToTop.classList.remove("show");

}
```

});

backToTop.addEventListener("click", () => {

```
window.scrollTo({
    top: 0,
    behavior: "smooth"
});
```

});

/* =========================================
CONTACT FORM
========================================= */

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", (event) => {
    // 1. Stop the page from reloading
    event.preventDefault();

    // 2. Gather the data from your HTML form inputs
    const formData = new FormData(contactForm);

    // 3. Send the data to Formspree using JavaScript
    fetch("https://formspree.io", {
        method: "POST",
        body: formData,
        headers: {
            'Accept': 'application/json' // This tells Formspree to reply with JSON
        }
    })
    .then(response => {
        if (response.ok) {
            // 4. Show your success message if it worked
            alert("Thank you for your message!");
            contactForm.reset(); // Clear the form fields
        } else {
            alert("Oops! There was a problem submitting your form.");
        }
    })
    .catch(error => {
        alert("Oops! There was a network error connection problem.");
    });
});




/* =========================================
CURRENT YEAR
========================================= */

document.getElementById("year").textContent =
new Date().getFullYear();
