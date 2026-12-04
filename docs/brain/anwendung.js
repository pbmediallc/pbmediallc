"use strict";

const element = (id) => document.getElementById(id);
const input = element("eingabe");
const inspector = element("inspektor");
const field = element("feld");
const mobile = matchMedia("(max-width:690px)");
const reduced = matchMedia("(prefers-reduced-motion:reduce)");
const dateFormat = new Intl.DateTimeFormat("de-DE", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const cleanup = (s) =>
  s
    .toLocaleLowerCase("de")
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .replace(/ß/g, "ss");
const label = (tag, className, value) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value) node.textContent = value;
  return node;
};

async function start() {
  const get = async (file) => {
    const response = await fetch(new URL(file, document.baseURI));
    if (!response.ok) throw Error(response.status);
    return response.json();
  };
  const [collection, poses] = await Promise.all([
    get("notizen.json"),
    get("projektionen.json"),
  ]);
  const notes = collection.notizen;
  const byId = new Map(notes.map((n) => [n.id, n]));
  const lookup = notes.map((note) => ({
    note,
    title: cleanup(note.titel),
    keywords: cleanup([note.fakt, ...note.tags].join(" ")),
    body: cleanup([note.text, note.typ].join(" ")),
  }));
  const imgCache = new Map();
  const points = new Map();
  const searchList = element("treffer");
  const noteContent = element("inhalt");
  let active = byId.has(location.hash.slice(1))
    ? location.hash.slice(1)
    : "probelauf";
  let found = notes;
  let query = "";
  let desiredPose = 0;
  let pose = 0;
  let arrowIndex = -1;
  let pointer = null;

  function matches(text) {
    const words = cleanup(text.trim()).split(/\s+/).filter(Boolean);
    if (!words.length) return notes;
    return lookup
      .map((item) => {
        const ranks = words.map((word) =>
          item.title.includes(word)
            ? 9
            : item.keywords.includes(word)
              ? 5
              : item.body.includes(word)
                ? 2
                : 0,
        );
        return {
          note: item.note,
          score: ranks.every(Boolean) ? ranks.reduce((a, b) => a + b, 0) : 0,
        };
      })
      .filter((result) => result.score)
      .sort((a, b) => b.score - a.score)
      .map((result) => result.note);
  }

  function relations(note) {
    const incoming = [];
    for (const item of notes)
      if (
        !note.verweise.some((v) => v.id === item.id) &&
        item.verweise.some((v) => v.id === note.id)
      )
        incoming.push(item);
    return { outgoing: note.verweise, incoming };
  }

  function renderResults() {
    const fragment = document.createDocumentFragment();
    found.forEach((n, index) => {
      const b = label("button", "notizwahl");
      b.type = "button";
      b.dataset.note = n.id;
      b.setAttribute("aria-current", String(n.id === active));
      if (index === arrowIndex) b.classList.add("tastatur");
      b.append(label("span", "notizart", n.typ), label("span", "", n.titel));
      fragment.append(b);
    });
    searchList.replaceChildren(fragment);
    element("anzahl").textContent = query
      ? `${found.length} Treffer`
      : `${notes.length} Notizen`;
    element("leer").hidden = found.length > 0;
    element("suche").querySelector(".leeren").hidden = !query;
    element("suche").querySelector("kbd").hidden = Boolean(query);
  }

  function referenceButton(id, reason) {
    const button = label("button", "verweis");
    button.type = "button";
    button.dataset.note = id;
    const content = label("span");
    content.append(
      label("small", "", reason),
      label("strong", "", byId.get(id).titel),
    );
    const arrow = label("i", "", "↗");
    arrow.setAttribute("aria-hidden", "true");
    button.append(content, arrow);
    return button;
  }
  function renderNote() {
    if (!active) {
      const blank = label("div");
      const title = label("h2", "", "Kein Treffer");
      title.id = "notiz-titel";
      blank.append(
        title,
        label(
          "p",
          "notiztext",
          "Versuch einen Namen, einen Ort oder eine andere Schreibweise.",
        ),
      );
      noteContent.replaceChildren(blank);
      return;
    }
    const note = byId.get(active);
    const info = label("div", "notizinfo");
    const title = label("h2", "", note.titel);
    title.id = "notiz-titel";
    const meta = label(
      "time",
      "zeit",
      dateFormat.format(new Date(`${note.datum}T12:00:00Z`)),
    );
    meta.dateTime = note.datum;
    info.append(
      label("span", "kategorie", note.typ),
      title,
      meta,
      label("p", "fakt", note.fakt),
      label("p", "notiztext", note.text),
    );
    const refs = label("div", "verweise");
    const { outgoing, incoming } = relations(note);
    if (outgoing.length) {
      refs.append(label("h3", "verweis-titel", "Verknüpfte Notizen"));
      outgoing.forEach((ref) =>
        refs.append(referenceButton(ref.id, ref.grund)),
      );
    }
    if (incoming.length) {
      refs.append(label("h3", "verweis-titel eingehend", "Erwähnt in"));
      incoming.forEach((item) =>
        refs.append(referenceButton(item.id, "Verweist auf diese Notiz")),
      );
    }
    if (note.echo) {
      refs.append(label("h3", "verweis-titel", "Verknüpfte Aktion"));
      const a = label("a", "verweis echo");
      a.href = "../mindspace/?ansicht=entwurf#echo";
      const c = label("span");
      c.append(
        label("small", "", "WhatsApp · Kommunikationsagent"),
        label("strong", "", "ECHOs Entwurf ansehen"),
      );
      const arrow = label("i", "", "↗");
      arrow.setAttribute("aria-hidden", "true");
      a.append(c, arrow);
      refs.append(a);
    }
    const copy = label("button", "kopieren", "Link zur Notiz kopieren");
    copy.type = "button";
    copy.dataset.copy = "1";
    refs.append(copy);
    noteContent.replaceChildren(info, refs);
  }

  function renderField() {
    const coords = poses[pose];
    const matchIds = new Set(found.map((n) => n.id));
    const rel = active
      ? relations(byId.get(active))
      : { incoming: [], outgoing: [] };
    const neighbors = new Set([
      ...rel.outgoing.map((r) => r.id),
      ...rel.incoming.map((n) => n.id),
    ]);
    notes.forEach((n) => {
      const b = points.get(n.id);
      const [x, y] = coords[n.id];
      b.style.left = `${x * 100}%`;
      b.style.top = `${y * 100}%`;
      b.classList.toggle("auswahl", n.id === active);
      b.classList.toggle("stumm", Boolean(query) && !matchIds.has(n.id));
      b.classList.toggle("west", x > 0.72);
      b.classList.toggle("trefferpunkt", Boolean(query) && matchIds.has(n.id));
      b.setAttribute("aria-pressed", String(n.id === active));
    });
    const svg = element("verbindungen");
    svg.replaceChildren();
    if (active) {
      const [x, y] = coords[active];
      neighbors.forEach((id) => {
        const [u, v] = coords[id];
        const line = document.createElementNS(
          "http://www.w3.org/2000/svg",
          "line",
        );
        line.setAttribute("class", "linie");
        for (const [key, value] of Object.entries({
          x1: x * 600,
          y1: y * 390,
          x2: u * 600,
          y2: v * 390,
        }))
          line.setAttribute(key, String(value));
        svg.append(line);
      });
    }
    element("feldstatus").textContent = query
      ? `${found.length} Treffer im Feld`
      : "Originalmodell";
    element("fokuslegende").textContent = active
      ? "Geöffnete Notiz"
      : "Kein Treffer";
  }

  function refresh() {
    renderResults();
    renderNote();
    renderField();
  }
  function openNote(id, { fromClick = false, writeHash = true } = {}) {
    if (!byId.has(id)) return;
    if (query && !found.some((n) => n.id === id)) {
      input.value = "";
      query = "";
      found = notes;
    }
    active = id;
    arrowIndex = -1;
    if (writeHash && location.hash !== `#${id}`)
      history.pushState(null, "", `#${id}`);
    refresh();
    element("meldung").textContent = `Geöffnet: ${byId.get(id).titel}`;
    if (fromClick && mobile.matches) {
      inspector.focus({ preventScroll: true });
      inspector.scrollIntoView({
        block: "start",
        behavior: reduced.matches ? "instant" : "smooth",
      });
    }
  }
  function applySearch() {
    query = input.value.trim();
    found = matches(query);
    arrowIndex = -1;
    if (!found.some((n) => n.id === active)) active = found[0]?.id || "";
    refresh();
    element("meldung").textContent = query
      ? `${found.length} Treffer`
      : "Alle Notizen";
  }
  function getPose(index) {
    if (!imgCache.has(index)) {
      const im = new Image();
      const promise = new Promise((resolve, reject) => {
        im.onload = () => resolve(im);
        im.onerror = () => {
          imgCache.delete(index);
          reject(Error("Aufnahme fehlt"));
        };
      });
      imgCache.set(index, promise);
      im.src = `./feld/${String(index).padStart(2, "0")}.webp`;
    }
    return imgCache.get(index);
  }
  async function rotate(index) {
    desiredPose = ((index % poses.length) + poses.length) % poses.length;
    const target = desiredPose;
    try {
      const im = await getPose(target);
      if (target !== desiredPose) return;
      pose = target;
      element("hirn").src = im.src;
      renderField();
    } catch {
      element("meldung").textContent =
        "Diese Ansicht konnte nicht geladen werden.";
    }
  }

  notes.forEach((n) => {
    const b = label("button", "nadel");
    b.type = "button";
    b.dataset.note = n.id;
    b.setAttribute("aria-label", `${n.titel} im Gehirn öffnen`);
    const dot = label("i");
    dot.setAttribute("aria-hidden", "true");
    b.append(dot, label("span", "punkt-label", n.kurz));
    points.set(n.id, b);
    element("punkte").append(b);
  });
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-note]");
    if (b) openNote(b.dataset.note, { fromClick: true });
  });
  document.addEventListener("click", async (e) => {
    const button = e.target.closest("[data-copy]");
    if (!button || !active) return;
    const url = new URL(location.href);
    url.hash = active;
    try {
      await navigator.clipboard.writeText(url.href);
      button.textContent = "Notizlink kopiert";
      element("meldung").textContent = "Notizlink kopiert";
    } catch {
      const a = label("a", "kopieren", "Permalink zur Notiz");
      a.href = url.href;
      button.replaceWith(a);
      a.focus();
    }
  });
  input.addEventListener("input", applySearch);
  element("suche").addEventListener("submit", (e) => {
    e.preventDefault();
    const n = found[Math.max(0, arrowIndex)];
    if (n) openNote(n.id, { fromClick: true });
  });
  input.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    if (!found.length) return;
    e.preventDefault();
    if (arrowIndex < 0)
      arrowIndex = e.key === "ArrowDown" ? 0 : found.length - 1;
    else
      arrowIndex =
        (arrowIndex + (e.key === "ArrowDown" ? 1 : -1) + found.length) %
        found.length;
    active = found[arrowIndex].id;
    refresh();
    searchList.children[arrowIndex]?.scrollIntoView({
      block: "nearest",
      inline: "nearest",
    });
    element("meldung").textContent = found[arrowIndex].titel;
  });
  document.addEventListener("keydown", (e) => {
    if (
      e.key === "/" &&
      !e.metaKey &&
      !e.ctrlKey &&
      document.activeElement !== input
    ) {
      e.preventDefault();
      input.focus();
      input.select();
    } else if (e.key === "Escape" && input.value) {
      input.value = "";
      applySearch();
      input.focus();
    }
  });
  element("suche")
    .querySelector(".leeren")
    .addEventListener("click", () => {
      input.value = "";
      applySearch();
      input.focus();
    });
  element("links").addEventListener("click", () => rotate(desiredPose - 1));
  element("rechts").addEventListener("click", () => rotate(desiredPose + 1));
  field.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || e.target.closest("button")) return;
    pointer = { id: e.pointerId, x: e.clientX, angle: desiredPose };
  });
  field.addEventListener("pointermove", (e) => {
    if (!pointer || e.pointerId !== pointer.id) return;
    const steps = Math.trunc(
      (e.clientX - pointer.x) / Math.max(8, field.clientWidth / 32),
    );
    if (steps === 0) return;
    if (!field.hasPointerCapture(e.pointerId))
      field.setPointerCapture(e.pointerId);
    rotate(pointer.angle - steps);
  });
  for (const event of ["pointerup", "pointercancel", "lostpointercapture"])
    field.addEventListener(event, () => {
      pointer = null;
    });
  window.addEventListener("popstate", () => {
    const id = location.hash.slice(1);
    openNote(byId.has(id) ? id : "probelauf", { writeHash: false });
  });
  refresh();
  for (const i of [1, poses.length - 1]) getPose(i).catch(() => {});
}

start().catch(() => {
  element("inhalt").textContent =
    "Die Beispielnotizen konnten nicht geladen werden. Bitte lade die Seite erneut.";
});
