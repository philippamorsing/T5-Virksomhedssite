/* KURV POPOVER */

// Finder kurvikonet og kurvens popover
const cartIcon = document.getElementById("cartIcon");
const cartPopover = document.getElementById("cartPopover");

// Når man klikker på kurvikonet, åbnes eller lukkes popoveren
cartIcon.addEventListener("click", function () {
  cartPopover.classList.toggle("active");
});

// Lukker kurvens popover, hvis man klikker udenfor kurven
document.addEventListener("click", function (event) {
  if (!event.target.closest(".cart-container")) {
    cartPopover.classList.remove("active");
  }
});

// _____________________________________________________

const burger = document.querySelector(".burger");
const menu = document.querySelector(".menu-titler");

function saetMenu(aaben) {
  menu.classList.toggle("aaben", aaben);
  burger.setAttribute("aria-expanded", aaben);
  burger.setAttribute("aria-label", aaben ? "Luk menu" : "Åbn menu");
}

// Åbn/luk ved klik på burgeren
burger.addEventListener("click", () => {
  saetMenu(!menu.classList.contains("aaben"));
});

// Luk når man vælger et menupunkt
menu.addEventListener("click", (e) => {
  if (e.target.closest("a")) saetMenu(false);
});

// Nulstil hvis skærmen bliver bred
window.matchMedia("(width >= 700px)").addEventListener("change", (e) => {
  if (e.matches) saetMenu(false);
});

// ____________________________________________________________

// js med forklaringer

// Vha. js tjekker vi felterne, når formularen sendes. Er et felt tomt, eller mangler e-mailen et @, vises en fejltekst under feltet. Er alt udfyldt, vises en tak-besked.

// ========== FORMULAR-VALIDERING ==========
const form = document.getElementById("kontaktForm");
const tak = document.getElementById("tak");
// getElementById finder et element i HTML ud fra dets id. Resultatet gemmes i en variabel (const), så man kan bruge det senere. form er formularen (<form id="kontaktForm">), og tak er tak-beskeden (<p id="tak">).

// form.addEventListener("submit", function (e) { betyder: "Når formularen bliver sendt, så kør den her funktion." Koden inde i { } kører altså først, når brugeren trykker på "Send besked". e er en pakke med information om det, der skete.
form.addEventListener("submit", function (e) {
  e.preventDefault(); // stopper browserens normale opførsel, som er at genindlæse siden og sætte data i adresselinjen.
  tak.hidden = true; //skjuler tak-beskeden, hvis den vistes fra sidste gang.

  const navn = form.navn.value;
  const email = form.email.value;
  const emne = form.emne.value;
  const besked = form.besked.value;
  // form.navn er feltet med name="navn", og .value er teksten i det. Teksten gemmes i variabler, så den er nem at tjekke.

  let ok = true; // Vi går ud fra, at alt er i orden. Hvis et felt er forkert, ændrer vi den til false. Den er let og ikke const, fordi værdien skal kunne ændres.

  //     if (navn === "") spørger, om feltet er tomt. === betyder "er helt lig med".
  // Hvis ja: teksten "Skriv dit navn." sættes ind i <span id="navnFejl"> under feltet, og ok bliver false.
  // Hvis nej: fejlteksten ryddes, så en gammel fejlbesked forsvinder, når brugeren har rettet det.
  if (navn === "") {
    document.getElementById("navnFejl").textContent = "Skriv dit navn.";
    ok = false;
  } else {
    document.getElementById("navnFejl").textContent = "";
  }

  if (!email.includes("@")) {
    document.getElementById("emailFejl").textContent = "Skriv en gyldig e-mail.";
    ok = false;
  } else {
    document.getElementById("emailFejl").textContent = "";
  }
  // !email.includes("@") betyder "hvis e-mailen ikke indeholder et @". ! betyder "ikke", og .includes() tjekker, om en bestemt tekst findes i en anden.

  if (emne === "") {
    document.getElementById("emneFejl").textContent = "Skriv et emne.";
    ok = false;
  } else {
    document.getElementById("emneFejl").textContent = "";
  }

  if (besked === "") {
    document.getElementById("beskedFejl").textContent = "Skriv en besked.";
    ok = false;
  } else {
    document.getElementById("beskedFejl").textContent = "";
  }
  // Besked: Tjekker samme måde som navn og emne, altså om feltet er tomt.

  if (ok) {
    tak.hidden = false; // viser tak-beskeden
    form.reset(); // tømmer felterne
  }
});
// Hvis ok stadig er true, har ingen af tjekkene fundet en fejl. Så vises tak-beskeden (hidden = false), og felterne tømmes (form.reset()).

// ___________________________________________________________

/* KATEGORI SLIDER */

// Funktion der flytter kategorierne frem og tilbage
function moveSlider(direction) {
  const grid = document.getElementById("categoryGrid");

  // Hvis man klikker frem, flyttes det første element til sidst
  if (direction === 1) {
    grid.appendChild(grid.firstElementChild);
  } else {
    // Hvis man klikker tilbage, flyttes det sidste element først
    grid.prepend(grid.lastElementChild);
  }
}

/* FAVORITKNAP */

// Finder alle favoritknapper på siden
const favoriteButtons = document.querySelectorAll(".favorite-button");

// Tilføjer en click event til hver favoritknap
favoriteButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Tilføjer eller fjerner klassen "active" ved klik
    // Klassen bruges til at ændre knappens udseende i CSS
    button.classList.toggle("active");
  });
});

/* PRODUKTBILLEDER MED HOVER */

// Finder alle produktbilleder
const productImages = document.querySelectorAll(".product-image");

productImages.forEach((image) => {
  // Når musen holdes over billedet, vises bagsiden af produktet
  image.addEventListener("mouseenter", () => {
    image.src = image.dataset.back;
  });

  // Når musen fjernes fra billedet, vises forsiden igen
  image.addEventListener("mouseleave", () => {
    image.src = image.dataset.front;
  });
});

/* TILFØJ TIL KURV - PRODUKTOVERSIGT */

// Finder alle knapper i produktoversigten
const productCartButtons = document.querySelectorAll(".product-buttons-grid button");

productCartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Ændrer knappens tekst, når der klikkes
    button.textContent = "TILFØJET!";

    // Efter 1,5 sekund ændres teksten tilbage
    setTimeout(() => {
      button.textContent = "TILFØJ TIL KURV";
    }, 1500);
  });
});

/* TILFØJ TIL KURV - PRODUKTSIDE */

// Finder alle knapper i produktets tilføj til kurv-sektion
const addToCartButtons = document.querySelectorAll(".add-to-cart button");

addToCartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Ændrer knappens tekst og tilføjer CSS-klassen "added"
    button.textContent = "TILFØJET!";
    button.classList.add("added");

    // Efter 1,5 sekund ændres teksten tilbage
    // CSS-klassen fjernes samtidig
    setTimeout(() => {
      button.textContent = "TILFØJ TIL KURV";
      button.classList.remove("added");
    }, 1500);
  });
});

/* PRODUKTGALLERI */

// Finder det store hovedbillede og alle små thumbnails
const mainImage = document.querySelector(".main-image");
const thumbnails = document.querySelectorAll(".thumbnail");

thumbnails.forEach((thumbnail) => {
  // Når man klikker på et lille billede,
  // vises det samme billede i det store billedfelt
  thumbnail.addEventListener("click", function () {
    mainImage.src = this.src;
  });
});

/* STØRRELSESVÆLGER */

// Finder alle størrelsesknapper, som ikke er disabled
const sizeButtons = document.querySelectorAll(".size-selection button:not(:disabled)");

sizeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Fjerner klassen "active" fra alle størrelser
    sizeButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    // Tilføjer klassen "active" til den valgte størrelse
    button.classList.add("active");
  });
});
