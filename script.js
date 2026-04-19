const toggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

toggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});
const roles = ["Web Developer", "Full Stack Learner", "CS Student"];
let i = 0;
let j = 0;
let currentRole = "";
let isDeleting = false;

function typeEffect() {
  currentRole = roles[i];
  
  if (!isDeleting) {
    document.getElementById("typing").textContent = currentRole.substring(0, j++);
  } else {
    document.getElementById("typing").textContent = currentRole.substring(0, j--);
  }

  if (j === currentRole.length + 1) {
    isDeleting = true;
    setTimeout(typeEffect, 1000);
    return;
  }

  if (j === 0) {
    isDeleting = false;
    i = (i + 1) % roles.length;
  }

  setTimeout(typeEffect, isDeleting ? 50 : 100);
}

typeEffect();