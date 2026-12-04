const rooms = {
  pixel: {
    agent: "PIXEL",
    room: "Content-Studio",
    image: "pixel.webp",
    alt: "PIXEL im pink beleuchteten Content-Studio mit Ringlicht und Schnittplätzen",
    title: "Karussell für Instagram einplanen",
    intro:
      "PIXEL hat sieben Folien über Automationen vorbereitet. Du entscheidest, ob sie in den Redaktionsplan kommen.",
    review: "Entwurf prüfen",
    detailLabel: "Instagram-Karussell",
    detail: "5 Automationen, die sofort Zeit sparen",
    extra:
      "Sieben Folien · Text und Bilder geprüft · Vorschlag für morgen, 18 Uhr",
    approve: "Für 18 Uhr einplanen",
    result: "Beispiel eingeplant",
    resultTitle: "Morgen um 18 Uhr",
    resultCopy:
      "PIXEL bestätigt im Beispielszenario den Platz im Redaktionsplan für das Karussell „5 Automationen, die sofort Zeit sparen“.",
  },
  echo: {
    agent: "ECHO",
    room: "Customer Success",
    image: "echo.webp",
    alt: "ECHO im Arbeitsraum für Customer Success in der F.R.I.D.A.Y.-Etage",
    title: "Eine Terminanfrage beantworten",
    intro:
      "Lena von Studio Nord wartet auf eine Rückmeldung. ECHO hat eine WhatsApp-Antwort für dich vorbereitet.",
    review: "Antwort lesen",
    detailLabel: "Antwort an Lena · Studio Nord",
    detail:
      "„Hi Lena, Donnerstag um 10 Uhr passt. Den Link zum Call schicke ich dir gleich mit.“",
    extra: "WhatsApp · Entwurf von ECHO",
    approve: "Antwort freigeben",
    result: "Beispiel gesendet",
    resultTitle: "Lena hat ihre Antwort",
    resultCopy:
      "ECHO meldet den Versand im Beispielszenario als erledigt. Der Termin am Donnerstag um 10 Uhr ist bestätigt.",
  },
};
const steps = { pixel: "start", echo: "start" };
if (
  location.hash === "#echo" &&
  new URLSearchParams(location.search).get("ansicht") === "entwurf"
) {
  steps.echo = "review";
}
const slides = [
  [
    "5 Automationen, die sofort Zeit sparen",
    "Fünf Stellen, an denen ein kleiner Handgriff jeden Tag wiederkommt. Wisch dich durch den Beispielentwurf.",
  ],
  [
    "Aus der Anfrage wird ein Kontakt",
    "Übernimm Name, E-Mail und Quelle aus dem Formular ins CRM. Trifft die Adresse erneut ein, ergänze den bestehenden Kontakt.",
  ],
  [
    "Der Termin erinnert an sich selbst",
    "Schicke nach der Buchung eine Bestätigung samt Kalenderlink. Wird der Termin verschoben, wandert auch die Erinnerung mit.",
  ],
  [
    "Aus einer Zusage wird eine Aufgabe",
    "Halte nach dem Gespräch fest, wer was bis wann übernimmt. Lege daraus eine Aufgabe für die richtige Person an.",
  ],
  [
    "Die Zahlung öffnet den Kurs",
    "Sobald der Zahlungsanbieter den Eingang bestätigt, schalte den Kurs frei und sende der Person ihren Zugangslink.",
  ],
  [
    "Jede Anfrage bekommt ein Gegenüber",
    "Ordne neue Nachrichten im Team-Postfach der zuständigen Person zu. Offene Antworten stehen am nächsten Morgen auf ihrer Liste.",
  ],
  [
    "Womit beginnst du?",
    "Nimm eine Übergabe aus dieser Liste. Benenne Auslöser und Ergebnis und teste den Ablauf mit einem einzigen Beispiel.",
  ],
];
let slideIndex = 0;
const get = (id) => document.getElementById(id);
function renderSlide() {
  get("slide-title").textContent = slides[slideIndex][0];
  get("slide-copy").textContent = slides[slideIndex][1];
  get("slide-number").textContent = slideIndex + 1 + " / " + slides.length;
  get("slide-prev").disabled = slideIndex === 0;
  get("slide-next").disabled = slideIndex === slides.length - 1;
  get("dots").replaceChildren(
    ...slides.map((_, index) => {
      const dot = document.createElement("i");
      if (index === slideIndex) dot.className = "current";
      return dot;
    }),
  );
}
function moveSlide(delta) {
  slideIndex = Math.max(0, Math.min(slides.length - 1, slideIndex + delta));
  renderSlide();
}
get("slide-prev").addEventListener("click", () => moveSlide(-1));
get("slide-next").addEventListener("click", () => moveSlide(1));
get("slides").addEventListener("keydown", (event) => {
  if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
  event.preventDefault();
  moveSlide(event.key === "ArrowRight" ? 1 : -1);
});
let touchX = null;
get("slides").addEventListener(
  "touchstart",
  (event) => {
    touchX = event.touches.length === 1 ? event.touches[0].clientX : null;
  },
  { passive: true },
);
get("slides").addEventListener(
  "touchend",
  (event) => {
    if (touchX === null) return;
    const distance = event.changedTouches[0].clientX - touchX;
    if (Math.abs(distance) > 45) moveSlide(distance < 0 ? 1 : -1);
    touchX = null;
  },
  { passive: true },
);
const actionButton = (action, text, primary = false) => {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.action = action;
  button.textContent = text;
  if (primary) button.className = "primary";
  return button;
};
function selected() {
  return location.hash === "#echo" ? "echo" : "pixel";
}
function render(announce = false) {
  const key = selected();
  const room = rooms[key];
  const step = steps[key];
  for (const link of document.querySelectorAll("[data-room-link]")) {
    if (link.dataset.roomLink === key)
      link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  }
  const photo = get("room-photo");
  if (photo.getAttribute("src") !== "./" + room.image)
    photo.src = "./" + room.image;
  photo.alt = room.alt;
  get("photo-caption").textContent = room.room;
  get("task-label").textContent = "Auftrag an " + room.agent;
  const done = step === "done";
  const declined = step === "declined";
  const review = step === "review";
  const state = get("state");
  state.dataset.done = String(done);
  state.textContent = done
    ? room.result
    : declined
      ? "Zurückgestellt"
      : review
        ? "Entwurf zur Prüfung"
        : "Wartet auf Freigabe";
  get("task-title").textContent = done
    ? room.resultTitle
    : declined
      ? "Auftrag zurückgestellt"
      : room.title;
  get("task-copy").textContent = done
    ? room.resultCopy
    : declined
      ? room.agent + " wartet auf deine nächste Entscheidung."
      : room.intro;
  get("detail").hidden = !review || key === "pixel";
  get("slides").hidden = !(review && key === "pixel");
  if (!get("slides").hidden) renderSlide();
  get("detail-label").textContent = room.detailLabel;
  get("detail-text").textContent = room.detail;
  get("detail-extra").textContent = room.extra;
  get("brain-link").hidden = !(key === "echo" && (review || done));
  const controls = get("controls");
  if (review)
    controls.replaceChildren(
      actionButton("approve", room.approve, true),
      actionButton("decline", "Zurückstellen"),
    );
  else if (done || declined) {
    const next = key === "pixel" ? "echo" : "pixel";
    controls.replaceChildren(
      actionButton("other", "Zu " + rooms[next].agent + " →", true),
      actionButton("restart", "Neu starten"),
    );
  } else
    controls.replaceChildren(actionButton("review", room.review + " →", true));
  if (announce)
    get("announcement").textContent =
      room.agent +
      ". " +
      state.textContent +
      ". " +
      get("task-title").textContent;
}
window.addEventListener("hashchange", () => render(true));
get("controls").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const key = selected();
  const action = button.dataset.action;
  if (action === "other") {
    const next = key === "pixel" ? "echo" : "pixel";
    location.hash = next;
    document
      .querySelector('[data-room-link="' + next + '"]')
      .focus({ preventScroll: true });
    return;
  }
  if (action === "restart" && key === "pixel") slideIndex = 0;
  steps[key] = {
    approve: "done",
    decline: "declined",
    review: "review",
    restart: "start",
  }[action];
  render(true);
  get("controls").querySelector("button").focus({ preventScroll: true });
});
const dialog = get("floor");
const floorButton = get("open-floor");
let returnFocus = floorButton;
floorButton.addEventListener("click", () => {
  returnFocus = floorButton;
  dialog.showModal();
  dialog.querySelector('[data-floor-room="' + selected() + '"]').focus();
});
get("close-floor").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  const roomButton = event.target.closest("[data-floor-room]");
  if (!roomButton) return;
  const room = roomButton.dataset.floorRoom;
  returnFocus = document.querySelector('[data-room-link="' + room + '"]');
  location.hash = room;
  dialog.close();
});
dialog.addEventListener("close", () => returnFocus.focus());
render();
