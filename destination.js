
// ===================================
// ONBOUGE225 - DESTINATIONS
// ===================================

let destinations = [];

// Charger les données JSON
async function loadDestinations() {
  try {
    const response = await fetch("../data/destinations.json");

    if (!response.ok) {
      throw new Error("Impossible de charger les destinations.");
    }

    destinations = await response.json();

    displayDestinations(destinations);
    displayDestinationDetails();
    populateReservationSelect();

  } catch (error) {
    console.error(error);

    const container = document.querySelector("#destinations-list");

    if (container) {
      container.innerHTML =
        "<p>Impossible de charger les destinations. Réessayez plus tard.</p>";
    }
  }
}

// Afficher les cartes des destinations
function displayDestinations(list) {
  const container = document.querySelector("#destinations-list");

  if (!container) return;

  if (list.length === 0) {
    container.innerHTML = "<p>Aucune destination trouvée.</p>";
    return;
  }

  container.innerHTML = list.map((destination) => `
    <article class="destination-card">
      <img
        src="${destination.image.replace("../", "")}"
        alt="${destination.name}"
        loading="lazy"
      >

      <div class="destination-content">
        <span>${destination.region}</span>
        <h3>${destination.name}</h3>
        <p>${destination.description}</p>

        <p><strong>${destination.price.toLocaleString("fr-FR")} FCFA</strong></p>

        <a
          href="details.html?id=${encodeURIComponent(destination.id)}"
          class="btn btn-primary"
        >
          Découvrir
        </a>
      </div>
    </article>
  `).join("");
}

// Recherche par nom
const searchInput = document.querySelector("#search");

if (searchInput) {
  searchInput.addEventListener("input", filterDestinations);
}

// Filtrage par région
const regionSelect = document.querySelector("#region");

if (regionSelect) {
  regionSelect.addEventListener("change", filterDestinations);
}

function filterDestinations() {
  const searchValue = searchInput
    ? searchInput.value.toLowerCase().trim()
    : "";

  const selectedRegion = regionSelect
    ? regionSelect.value.toLowerCase()
    : "all";

  const filtered = destinations.filter((destination) => {
    const matchesName = destination.name
      .toLowerCase()
      .includes(searchValue);

    const matchesRegion =
      selectedRegion === "all" ||
      destination.region.toLowerCase() === selectedRegion;

    return matchesName && matchesRegion;
  });

  displayDestinations(filtered);
}

// Afficher les détails d'une destination
function displayDestinationDetails() {
  const title = document.querySelector("#destination-title");

  if (!title) return;

  const params = new URLSearchParams(window.location.search);
  const destinationId = params.get("id");

  const destination = destinations.find(
    (item) => item.id === destinationId
  );

  if (!destination) {
    title.textContent = "Destination introuvable";
    return;
  }

  document.querySelector("#destination-title").textContent =
    destination.name;

  document.querySelector("#destination-description").textContent =
    destination.description;

  const image = document.querySelector("#destination-image");

  if (image) {
    image.src = destination.image.replace("../", "");
    image.alt = destination.name;
  }

  const region = document.querySelector("#destination-region");

  if (region) {
    region.textContent = destination.location;
  }

  const price = document.querySelector("#destination-price");

  if (price) {
    price.textContent =
      destination.price.toLocaleString("fr-FR") + " FCFA";
  }

  // Préparer le lien de réservation
  const reservationLink = document.querySelector("#reservation-link");

  if (reservationLink) {
    reservationLink.href =
      `reservation.html?destination=${encodeURIComponent(destination.id)}`;
  }
}

// Remplir le select du formulaire de réservation
function populateReservationSelect() {
  const select = document.querySelector("#destination");

  if (!select) return;

  select.innerHTML = '<option value="">Choisir une destination</option>';

  destinations.forEach((destination) => {
    const option = document.createElement("option");

    option.value = destination.id;
    option.textContent = destination.name;

    select.appendChild(option);
  });

  // Préselection depuis l'URL
  const params = new URLSearchParams(window.location.search);
  const selectedId = params.get("destination");

  if (selectedId) {
    select.value = selectedId;
  }
}

// Lancer le chargement
loadDestinations();
