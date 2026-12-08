
// ===================================
// ONBOUGE225 - JAVASCRIPT PRINCIPAL
// ===================================

// Année automatique dans le footer
const yearElement = document.querySelector("#current-year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Menu de navigation mobile
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("active");
    menuButton.setAttribute("aria-expanded", isOpen);
  });
}

// Formulaire de contact
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const subject = document.querySelector("#subject").value.trim();
    const message = document.querySelector("#message").value.trim();

    if (!name || !email || !subject || !message) {
      alert("Veuillez remplir tous les champs.");
      return;
    }

    const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!emailIsValid) {
      alert("Veuillez saisir une adresse e-mail valide.");
      return;
    }

    alert(
      "Votre formulaire est correctement rempli. " +
      "L'envoi réel nécessitera un service de traitement."
    );

    contactForm.reset();
  });
}
