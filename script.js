// ==========================
// TYPING EFFECT
// ==========================

const roles = [

  "Aspiring Engineer",
  "Web Developer",
  "AI Enthusiast",
  "DSA Learner"

];

let roleIndex = 0;
let charIndex = 0;

const typingElement = document.querySelector(".typing-text");

function typeEffect(){

  if(charIndex < roles[roleIndex].length){

    typingElement.textContent +=
    roles[roleIndex].charAt(charIndex);

    charIndex++;

    setTimeout(typeEffect, 100);

  }

  else{

    setTimeout(eraseEffect, 1500);
  }
}

function eraseEffect(){

  if(charIndex > 0){

    typingElement.textContent =
    roles[roleIndex].substring(0, charIndex - 1);

    charIndex--;

    setTimeout(eraseEffect, 50);
  }

  else{

    roleIndex++;

    if(roleIndex >= roles.length){

      roleIndex = 0;
    }

    setTimeout(typeEffect, 300);
  }
}

document.addEventListener("DOMContentLoaded", () => {

  if(typingElement){

    typeEffect();
  }
});

// ==========================
// SCROLL REVEAL ANIMATION
// ==========================

const revealElements =
document.querySelectorAll(

  ".about, .project-card, .timeline-card, .achievement-card, .certificate-card, .contact-container"

);

window.addEventListener("scroll", revealOnScroll);

function revealOnScroll(){

  const windowHeight = window.innerHeight;

  revealElements.forEach((element) => {

    const elementTop =
    element.getBoundingClientRect().top;

    if(elementTop < windowHeight - 100){

      element.classList.add("show");
    }
  });
}

// ==========================
// ACHIEVEMENT COUNTER
// ==========================

const counters =
document.querySelectorAll(".achievement-card h3");

let started = false;

window.addEventListener("scroll", () => {

  const section =
  document.querySelector(".achievements");

  if(!started &&
    window.scrollY >
    section.offsetTop - 500){

    counters.forEach((counter) => {

      const target =
      parseFloat(counter.innerText);

      let count = 0;

      const speed = target / 100;

      function updateCounter(){

        count += speed;

        if(count < target){

          counter.innerText =
          Math.floor(count);

          requestAnimationFrame(updateCounter);
        }

        else{

          counter.innerText =
          target +
          (counter.innerText.includes("+")
          ? "+"
          : "");
        }
      }

      updateCounter();
    });

    started = true;
  }
});

// ==========================
// ACTIVE NAVBAR
// ==========================

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach((section) => {

    const sectionTop =
    section.offsetTop;

    if(pageYOffset >= sectionTop - 200){

      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {

    link.classList.remove("active");

    if(link.getAttribute("href")
      === `#${current}`){

      link.classList.add("active");
    }
  });
});