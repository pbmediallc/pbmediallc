import { createAgentenBuero, BUERO_EINLEITUNG, BUERO_ABTEILUNGEN, erstelleDrehbuch, erstelleStimme } from './renderer/etage.js';
const rooms = {
  pixel: {
    agent: "PIXEL",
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
let activeCase = location.hash === "#echo" ? "echo" : "pixel";
function render(announce = false) {
  const key = activeCase;
  const room = rooms[key];
  const step = steps[key];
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

// Originaler Browserrenderer und fiktives Drehbuch der öffentlichen F.R.I.D.A.Y.-Website.
const host = get('stage');
const dialog = get('case-dialog');
const roomFor = Object.fromEntries(BUERO_ABTEILUNGEN.map(room => [room.bot.toLowerCase(), room.id]));
const caseByRoom = { [roomFor.pixel]: 'pixel', [roomFor.echo]: 'echo' };
const sourceCase = { 'demo-wa':'echo', 'demo-karussell':'pixel' };
const idByCase = { echo:'demo-wa', pixel:'demo-karussell' };
let book = erstelleDrehbuch();
let office = null;
let stageInView = true;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const voice = erstelleStimme({einleitung: BUERO_EINLEITUNG});
const urlRoom = () => roomFor[location.hash.slice(1).toLowerCase()] || '';
const wantsDraft = () => new URLSearchParams(location.search).get('ansicht') === 'entwurf';
function sync() {
  if (!office) return;
  office.setArbeitsliste(book.liste());
  office.setView(book.sicht());
}
function selectRoom(id) {
  if (!id || office?.snapshot().auswahl === id) return;
  host.querySelector('.abu-k-pod[data-buero-abteilung="' + id + '"]')?.click();
}
function openCase(key, review) {
  activeCase = key;
  if (review && steps[key] === 'start') steps[key] = 'review';
  render(true);
  if (!dialog.open) { dialog.showModal(); office?.setSichtbar(false); }
  get('close-case').focus({preventScroll:true});
}
function decision(key, kind) {
  if (!book.erledige(idByCase[key], kind)) return false;
  steps[key] = kind === 'approve' ? 'done' : 'declined';
  sync();
  if (dialog.open && activeCase === key) render(true);
  return true;
}
function restart(key) {
  const other = key === 'echo' ? 'pixel' : 'echo';
  book = erstelleDrehbuch();
  if (steps[other] === 'done' || steps[other] === 'declined') book.erledige(idByCase[other], steps[other] === 'done' ? 'approve' : 'reject');
  steps[key] = 'start';
  if (key === 'pixel') slideIndex = 0;
  sync();
}
function route() {
  const room = urlRoom();
  if (!room) return;
  selectRoom(room);
  if (caseByRoom[room] && wantsDraft()) openCase(caseByRoom[room], true);
}
function offerCase() {
  if (!office) return;
  const key = caseByRoom[office.snapshot().auswahl];
  get('room-dock').hidden = !key;
  if (key) {
    get('case-open').dataset.key = key;
    get('case-open').textContent = key === 'echo' ? 'ECHOs Antwort ansehen →' : 'PIXELs Karussell ansehen →';
  }
}
get('case-open').addEventListener('click',event => openCase(event.currentTarget.dataset.key, true));
get('close-case').addEventListener('click', () => dialog.close());
get('controls').addEventListener('click', event => {
  const action = event.target.closest('button[data-action]')?.dataset.action;
  if (!action) return;
  if (action === 'other') {
    const next = activeCase === 'pixel' ? 'echo' : 'pixel';
    selectRoom(roomFor[next]);
    openCase(next, true);
    return;
  }
  if (action === 'restart') restart(activeCase);
  if (action === 'review') steps[activeCase] = 'review';
  if (action === 'approve' || action === 'decline') decision(activeCase, action === 'approve' ? 'approve' : 'reject');
  render(true);
  get('controls').querySelector('button')?.focus({preventScroll:true});
});
document.querySelectorAll('[data-alternative]').forEach(button => button.addEventListener('click', () => openCase(button.dataset.alternative, true)));
window.addEventListener('hashchange', route);
try {
  const day = new Date();
  try { localStorage.setItem('friday.mindspace.erklaert', `${day.getFullYear()}-${day.getMonth()+1}-${day.getDate()}`); } catch {}
  let replayingVoiceButton = false;
  host.addEventListener('click', event => {
    if (replayingVoiceButton || !event.target.closest('[data-buero-modus="fuehrung"], [data-buero-erzaehl], [data-buero-tour-pause], [data-buero-tour-schritt]')) return;
    voice.wecken();
    if (office?.snapshot().modus === 'fuehrung') return;
    const control = event.target.closest('button');
    book.ruhe(); sync(); voice.vorladen();
    if (control && !control.isConnected && control.hasAttribute('data-buero-erzaehl')) {
      event.stopPropagation(); replayingVoiceButton = true;
      try { host.querySelector('[data-buero-erzaehl]')?.click(); } finally { replayingVoiceButton = false; }
    }
  }, true);
  office = createAgentenBuero(host, {
    lite: matchMedia('(max-width:760px)').matches, dprMax: matchMedia('(max-width:760px)').matches ? 1.5 : 1.8,
    vorschau: true, bewegt: () => !reduced.matches && !document.hidden && !dialog.open,
    sparsam: () => false,
    sprich: (text, art) => {
      if (art !== 'auto') return voice.sprich(text);
      queueMicrotask(() => host.querySelector('[data-buero-modus=etage]')?.click());
      return Promise.resolve({ok:false,reason:'superseded'});
    },
    stumm: () => voice.stumm(),
    ton: {start:()=>Promise.resolve(false),stop(){},laeuft:()=>false,silbe(){},musikAus(){},stimmenAus(){},einstellung:()=>({musik:false,stimmen:false,alles:false})},
    freigabe: {
      frage: id => book.frage(id),
      ausfuehren: async (id, kind) => ({ok:decision(sourceCase[id],kind), text:'Im Beispielszenario erledigt.'})
    }
  });
  sync();
  office.setVorschau(false);
  office.setSichtbar(true);
  const live = office.snapshot().webgl;
  get('loading').hidden = true;
  get('fallback').hidden = live;
  host.classList.toggle('without-webgl',!live);
  const updateVisibility = () => office.setSichtbar(stageInView && !document.hidden && !dialog.open);
  new IntersectionObserver(entries => {stageInView = entries[0].isIntersecting;updateVisibility();}).observe(host);
  document.addEventListener('visibilitychange',updateVisibility);
  dialog.addEventListener('close',()=>{ updateVisibility(); get('case-open').focus({preventScroll:true}); });
  new MutationObserver(offerCase).observe(host.querySelector('.abu-funk'),{childList:true,subtree:true});
  host.addEventListener('click', () => requestAnimationFrame(offerCase));
  setInterval(() => { if (stageInView && !document.hidden && !dialog.open && office.snapshot().modus !== 'fuehrung' && book.takt()) sync(); },5200);
  route();offerCase();
} catch (error) {
  get('loading').hidden = true;
  get('fallback').hidden = false;
  if (caseByRoom[urlRoom()] && wantsDraft()) openCase(caseByRoom[urlRoom()],true);
  console.warn('Die 3D-Etage konnte nicht starten.', error);
}
