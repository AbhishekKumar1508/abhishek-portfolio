
console.log("Welcome to my personal website!");

const words = [
    "Student",
    "Web Designer",
    "BBA Student",
    "Future Professional"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typingEffect() {
    const typingElement = document.getElementById("typing");

    if (!typingElement) return;

    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingElement.textContent = currentWord.substring(0, charIndex);

    let speed = deleting ? 70 : 120;

    if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        speed = 1200;
    } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }

    setTimeout(typingEffect, speed);
}

typingEffect();

// Dark Mode Function

const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.innerHTML = "☀️ Light Mode";
    } else {
        themeButton.innerHTML = "🌙 Dark Mode";
    }

});

// Scroll To Top Button

const topButton = document.getElementById("topBtn");

window.onscroll = function() {
    if (document.documentElement.scrollTop > 200) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }
};

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Visitor Counter

let visits = localStorage.getItem("websiteVisits");

if (visits === null) {
    visits = 0;
}

visits++;

localStorage.setItem("websiteVisits", visits);

document.getElementById("visitor-count").textContent = visits;
