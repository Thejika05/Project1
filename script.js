// Mobile navigation menu
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", function() {
    navMenu.classList.toggle("active");
});

// Close menu after clicking navigation link
document.querySelectorAll("#navMenu a").forEach(link => {
    link.addEventListener("click", function() {
        navMenu.classList.remove("active");
    });
});

// Scroll animation
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(".reveal").forEach(section => {
    observer.observe(section);
});

console.log("Welcome to Thejika K's Portfolio!");
