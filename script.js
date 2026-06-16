const zones = {
  espresso: {
    title: "Espresso Bar",
    copy: "The main counter for signature drinks, pastries, and quick conversations with the baristas.",
    best: "coffee tastings and quick orders",
    noise: "medium",
  },
  library: {
    title: "Library",
    copy: "A softer corner with book walls, reading lamps, solo seats, and study-friendly table service.",
    best: "reading, studying, quiet work",
    noise: "low",
  },
  game: {
    title: "Game Room",
    copy: "A playful room for chess, pool, board games, arcade sessions, and small group bookings.",
    best: "friends, tournaments, team nights",
    noise: "lively",
  },
  stage: {
    title: "Stage",
    copy: "The small performance area for acoustic sets, poetry, open mic nights, and private cafe events.",
    best: "music, poetry, community events",
    noise: "event-based",
  },
  patio: {
    title: "Patio",
    copy: "Open-air seating for brunch, sunset drinks, celebrations, and calmer evening conversations.",
    best: "fresh air and group photos",
    noise: "medium-low",
  },
};

const zoneTitle = document.querySelector("#zone-title");
const zoneCopy = document.querySelector("#zone-copy");
const zoneBest = document.querySelector("#zone-best");
const zoneNoise = document.querySelector("#zone-noise");
const zoneButtons = document.querySelectorAll(".zone-button");
const mapPins = document.querySelectorAll(".map-pin");

function setZone(zoneName) {
  const zone = zones[zoneName];
  if (!zone) return;

  zoneTitle.textContent = zone.title;
  zoneCopy.textContent = zone.copy;
  zoneBest.textContent = zone.best;
  zoneNoise.textContent = zone.noise;

  zoneButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.zone === zoneName);
  });

  mapPins.forEach((pin) => {
    pin.classList.toggle("active", pin.dataset.zone === zoneName);
  });
}

zoneButtons.forEach((button) => {
  button.addEventListener("click", () => setZone(button.dataset.zone));
});

mapPins.forEach((pin) => {
  pin.addEventListener("click", () => setZone(pin.dataset.zone));
});

const dateInput = document.querySelector('input[type="date"]');
if (dateInput) {
  dateInput.min = new Date().toISOString().split("T")[0];
}

const bookingForm = document.querySelector("#booking-form");
const formStatus = document.querySelector("#form-status");

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(bookingForm);
  const name = data.get("name").toString().trim() || "Guest";
  const visit = data.get("visit");
  const guests = data.get("guests");
  const date = data.get("date");

  formStatus.textContent = `${name}, your ${visit.toLowerCase()} request for ${guests} guest(s) on ${date} is available.`;
  bookingForm.reset();
  if (dateInput) dateInput.min = new Date().toISOString().split("T")[0];
});
