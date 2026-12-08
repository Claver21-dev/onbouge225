
// ===================================
// ONBOUGE225 - RESERVATION
// ===================================

const reservationForm = document.querySelector("#reservation-form");

if (reservationForm) {
  reservationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const fullname = document.querySelector("#fullname").value.trim();
    const email = document.querySelector("#email").value.trim();
    const phone = document.querySelector("#phone").value.trim();
    const destination = document.querySelector("#destination").value;
    const date = document.querySelector("#visit-date").value;
    const visitors = Number(document.querySelector("#visitors").value);

    if (
      !fullname ||
      !email ||
      !phone ||
      !destination ||
      !date ||
      visitors < 1
    ) {
      alert("Veuillez remplir correctement tous les champs.");
      return;
    }

    const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!emailIsValid) {
      alert("Veuillez saisir une adresse e-mail valide.");
      return;
    }

    const selectedDate = new Date(date + "T00:00:00");
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      alert("Veuillez choisir une date future.");
      return;
    }

    const paymentMethod = document.querySelector(
      'input[name="payment"]:checked'
    );

    if (!paymentMethod) {
      alert("Veuillez choisir un moyen de paiement.");
      return;
    }

    const booking = {
      fullname,
      email,
      phone,
      destination,
      date,
      visitors,
      paymentMethod: paymentMethod.value
    };

    console.log("Demande de réservation :", booking);

    alert(
      "Votre demande est prête ! " +
      "La confirmation et le paiement seront disponibles " +
      "après la connexion à notre système sécurisé."
    );

    reservationForm.reset();
  });
}