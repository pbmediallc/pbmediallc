"use strict";

const element = (id) => document.getElementById(id);
const input = element("eingabe");
const inspector = element("inspektor");
const field = element("feld");
const mobile = matchMedia("(max-width:760px)");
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
  let active = byId.has(location.hash.slice(1)) ? location.hash.slice(1) : "";
  const regions = [
    {
      key: "projekte",
      name: "Projekte",
      place: "Stirnlappen",
      color: "#64e8ff",
      anchor: [84, 40],
    },
    {
      key: "menschen",
      name: "Menschen",
      place: "Schläfe links",
      color: "#6af0ce",
    },
    {
      key: "organisationen",
      name: "Organisationen",
      place: "Schläfe rechts",
      color: "#77baff",
    },
    {
      key: "entscheidungen",
      name: "Entscheidungen",
      place: "Scheitel",
      color: "#70d8ff",
      anchor: [35, 11],
    },
    {
      key: "sitzungen",
      name: "Sitzungen",
      place: "Hinterhaupt",
      color: "#92a5ff",
      anchor: [17, 38],
    },
    {
      key: "wissen",
      name: "Wissen & Lektionen",
      place: "Kleinhirn",
      color: "#9d9dff",
      anchor: [20, 82],
    },
    { key: "mitte", name: "Kern & Karten", place: "Mitte", color: "#e2f8ff" },
    {
      key: "eingang",
      name: "Gedächtnis",
      place: "Hippocampus",
      color: "#a0ffdb",
      anchor: [62, 89],
    },
  ];
  for (const l of regions)
    l.ids = notes.filter((n) => n.ordner === l.key).map((n) => n.id);
  const regionByKey = new Map(regions.map((l) => [l.key, l]));
  const regionButtons = new Map();
  const signs = new Map();
  const historyNotes = [];
  const undirected = new Map();
  for (const n of notes)
    for (const v of n.verweise) {
      const key = [n.id, v.id].sort().join("|");
      undirected.set(key, [n.id, v.id]);
    }
  const connected = new Set([...undirected.values()].flat());
  let mode = "alles",
    region = "",
    showIndex = false,
    zoom = 1;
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
    element("resultate").hidden = !(
      query ||
      region ||
      showIndex ||
      mode === "waisen"
    );
    element("alle-notizen").setAttribute("aria-expanded", String(showIndex));
    element("region-aus").hidden = !region;
    for (const [key, b] of regionButtons)
      b.setAttribute("aria-pressed", String(key === region));
    for (const [key, b] of signs) b.classList.toggle("aktiv", key === region);
    for (const b of document.querySelectorAll("[data-modus]"))
      b.setAttribute("aria-pressed", String(b.dataset.modus === mode));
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
  function overviewButton(note) {
    const b = label("button", "auswahlknopf", note.titel);
    b.type = "button";
    b.dataset.note = note.id;
    return b;
  }
  function renderNote() {
    element("abwahl").hidden = !active && !region;
    element("blattgriff").querySelector("span").textContent = active
      ? byId.get(active).titel
      : region
        ? regionByKey.get(region).name
        : "Zuletzt gelesen";
    for (const b of element("zeitliste").children)
      b.setAttribute("aria-current", String(b.dataset.note === active));
    if (!active) {
      const div = label("div");
      const title = label("h2");
      title.id = "notiz-titel";
      if (query && !found.length) {
        title.textContent = "Kein Treffer";
        div.append(
          title,
          label(
            "p",
            "einstieg",
            "Versuch einen Namen, einen Ort oder eine andere Schreibweise.",
          ),
        );
      } else if (region || mode === "waisen") {
        const l = regionByKey.get(region);
        title.textContent = l ? l.name : "Waisen";
        div.append(
          label("span", "kategorie", l ? l.place : "Ohne Notizverweis"),
          title,
        );
        found.forEach((n) => div.append(overviewButton(n)));
      } else {
        title.textContent = "Zuletzt gelesen";
        div.append(label("span", "kategorie", "F.R.I.D.A.Y. · Wissen"), title);
        if (historyNotes.length)
          historyNotes
            .slice(0, 3)
            .forEach((id) => div.append(overviewButton(byId.get(id))));
        else
          div.append(
            label(
              "p",
              "einstieg",
              "Öffne eine Notiz im Gehirn, im Navigator oder in der Zeitleiste.",
            ),
          );
        const distr = label("div", "verteilung");
        distr.append(label("h3", "verweis-titel", "Lappen-Verteilung"));
        const max = Math.max(...regions.map((l) => l.ids.length));
        for (const l of regions) {
          const button = label("button");
          button.type = "button";
          button.dataset.region = l.key;
          button.disabled = !l.ids.length;
          button.style.setProperty("--lc", l.color);
          button.style.setProperty(
            "--anteil",
            `${(l.ids.length / max) * 100}%`,
          );
          button.append(
            label("label", "", l.name),
            label("i"),
            label("span", "", String(l.ids.length)),
          );
          distr.append(button);
        }
        div.append(distr);
        const original = label(
          "button",
          "original-link",
          "Originalaufnahme ansehen",
        );
        original.type = "button";
        original.setAttribute("aria-haspopup", "dialog");
        original.addEventListener("click", () =>
          element("original").showModal(),
        );
        div.append(original);
      }
      noteContent.replaceChildren(div);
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
      b.classList.toggle(
        "stumm",
        Boolean(query || region || mode === "waisen") && !matchIds.has(n.id),
      );
      b.classList.toggle("west", x > 0.72);
      b.classList.toggle("trefferpunkt", Boolean(query) && matchIds.has(n.id));
      b.setAttribute("aria-pressed", String(n.id === active));
    });
    const svg = element("verbindungen");
    svg.replaceChildren();
    const pairs =
      mode === "struktur" || mode === "fluss"
        ? [...undirected.values()].filter(
            ([a, b]) => !region || matchIds.has(a) || matchIds.has(b),
          )
        : active
          ? [...neighbors].map((id) => [active, id])
          : [];
    pairs.forEach(([origin, id]) => {
      const [x, y] = coords[origin];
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
    leaderLines();
    element("feldstatus").textContent = query
      ? `${found.length} Treffer im Feld`
      : "Originalmodell";
    element("fokuslegende").textContent =
      zoom === 1 ? "Ziehen zum Drehen" : `${Math.round(zoom * 100)} %`;
  }

  function refresh() {
    renderResults();
    renderNote();
    renderField();
  }
  function openNote(id, { fromClick = false, writeHash = true } = {}) {
    if (!byId.has(id)) return;
    if (fromClick && element("buehne").classList.contains("erkundet")) {
      element("buehne").classList.remove("erkundet");
      element("erkunden").setAttribute("aria-pressed", "false");
      requestAnimationFrame(leaderLines);
    }
    if (
      (query || region || mode === "waisen") &&
      !found.some((n) => n.id === id)
    ) {
      input.value = "";
      query = "";
      region = "";
      mode = "alles";
      syncMode();
      found = notes;
    }
    active = id;
    if (fromClick) {
      const prev = historyNotes.indexOf(id);
      if (prev >= 0) historyNotes.splice(prev, 1);
      historyNotes.unshift(id);
    }
    arrowIndex = -1;
    if (writeHash && location.hash !== `#${id}`)
      history.pushState(null, "", `#${id}`);
    refresh();
    element("meldung").textContent = `Geöffnet: ${byId.get(id).titel}`;
    if (fromClick && mobile.matches) {
      setSheet(true);
      element("blattgriff").focus({ preventScroll: true });
    }
  }
  function applySearch() {
    query = input.value.trim();
    found = matches(query).filter(
      (n) =>
        (!region || region === n.ordner) &&
        (mode !== "waisen" || !connected.has(n.id)),
    );
    arrowIndex = -1;
    if (query && !found.some((n) => n.id === active))
      active = found[0]?.id || "";
    if (!query && !found.some((n) => n.id === active)) active = "";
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
    if (!steps && desiredPose === pointer.angle) return;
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
    if (byId.has(id)) {
      openNote(id, { writeHash: false });
      setSheet(true);
    } else {
      active = "";
      region = "";
      input.value = "";
      setSheet(false);
      applySearch();
    }
  });
  function setSheet(open) {
    inspector.classList.toggle("offen", open);
    element("blattgriff").setAttribute("aria-expanded", String(open));
  }
  function syncMode() {
    const frame = element("buehne");
    for (const m of ["fluss", "struktur", "waisen"])
      frame.classList.toggle(`modus-${m}`, mode === m);
  }
  function leaderLines() {
    const area = document.querySelector(".bildraum").getBoundingClientRect(),
      img = field.getBoundingClientRect();
    if (!area.width || !area.height) return;
    const svg = element("fuehrung");
    svg.setAttribute("viewBox", `0 0 ${area.width} ${area.height}`);
    svg.replaceChildren();
    for (const l of regions) {
      if (!l.anchor || !l.ids.length) continue;
      const target = l.ids.map((id) => poses[pose][id]);
      const x = target.reduce((s, p) => s + p[0], 0) / target.length,
        y = target.reduce((s, p) => s + p[1], 0) / target.length;
      const sx = (l.anchor[0] * area.width) / 100,
        sy = (l.anchor[1] * area.height) / 100;
      const line = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "line",
      );
      for (const [k, v] of Object.entries({
        x1: sx,
        y1: sy,
        x2: img.x - area.x + x * img.width,
        y2: img.y - area.y + y * img.height,
        stroke: l.color,
      }))
        line.setAttribute(k, String(v));
      svg.append(line);
    }
  }
  function selectRegion(key) {
    const l = regionByKey.get(key);
    if (!l?.ids.length) return;
    region = region === key ? "" : key;
    mode = "alles";
    syncMode();
    active = "";
    query = "";
    input.value = "";
    showIndex = false;
    applySearch();
    setSheet(false);
  }
  function setZoom(next) {
    zoom = Math.max(0.75, Math.min(1.75, Math.round(next * 100) / 100));
    field.style.setProperty("--zoom", zoom);
    element("kleiner").disabled = zoom <= 0.75;
    element("groesser").disabled = zoom >= 1.75;
    renderField();
  }
  element("statistik").textContent =
    `${notes.length} Notizen · ${undirected.size} Verbindungen · ${regions.filter((l) => l.ids.length).length} Lappen`;
  for (const l of regions) {
    const b = label("button", "lappen");
    b.type = "button";
    b.dataset.region = l.key;
    b.disabled = !l.ids.length;
    b.style.setProperty("--lc", l.color);
    const name = label("span", "lappenwort");
    name.append(label("b", "", l.name), label("small", "", l.place));
    b.append(
      label("i", "lk-dot"),
      name,
      label("span", "zaehler", String(l.ids.length)),
    );
    regionButtons.set(l.key, b);
    element("regionen").append(b);
    if (l.ids.length && l.anchor) {
      const s = label("button", "schild");
      s.type = "button";
      s.dataset.region = l.key;
      s.setAttribute("aria-label", `${l.name} im Gehirn auswählen`);
      s.style.setProperty("--lc", l.color);
      s.style.setProperty("--x", `${l.anchor[0]}%`);
      s.style.setProperty("--y", `${l.anchor[1]}%`);
      const t = label("span");
      t.append(label("b", "", l.name), label("small", "", l.place));
      s.append(label("i", "sch-dot"), t, label("em", "", String(l.ids.length)));
      signs.set(l.key, s);
      element("schilder").append(s);
    }
    for (const id of l.ids) points.get(id).style.setProperty("--lc", l.color);
  }
  for (const n of [...notes].sort((a, b) => b.datum.localeCompare(a.datum))) {
    const b = label("button", "zeiteintrag");
    b.type = "button";
    b.dataset.note = n.id;
    b.style.setProperty("--lc", regionByKey.get(n.ordner).color);
    b.append(
      label("small", "", `${n.datum.slice(8, 10)}.09. · ${n.typ}`),
      label("span", "", n.titel),
    );
    element("zeitliste").append(b);
  }
  document.addEventListener("click", (event) => {
    const r = event.target.closest("button[data-region]");
    if (r && !r.disabled) selectRegion(r.dataset.region);
    const b = event.target.closest("button[data-modus]");
    if (b) {
      mode = b.dataset.modus;
      region = "";
      active = "";
      input.value = "";
      query = "";
      showIndex = false;
      setSheet(false);
      syncMode();
      applySearch();
    }
  });
  element("alle-notizen").addEventListener("click", () => {
    showIndex = !showIndex;
    active = "";
    region = "";
    mode = "alles";
    syncMode();
    input.value = "";
    applySearch();
    if (showIndex) input.focus();
  });
  element("region-aus").addEventListener("click", () => {
    region = "";
    active = "";
    applySearch();
  });
  element("abwahl").addEventListener("click", () => {
    active = "";
    region = "";
    query = "";
    input.value = "";
    setSheet(false);
    history.pushState(null, "", location.pathname + location.search);
    applySearch();
  });
  element("blattgriff").addEventListener("click", () =>
    setSheet(!inspector.classList.contains("offen")),
  );
  element("erkunden").addEventListener("click", () => {
    const on = element("buehne").classList.toggle("erkundet");
    element("erkunden").setAttribute("aria-pressed", String(on));
    requestAnimationFrame(leaderLines);
  });
  element("groesser").addEventListener("click", () => setZoom(zoom + 0.25));
  element("kleiner").addEventListener("click", () => setZoom(zoom - 0.25));
  element("mitte").addEventListener("click", () => {
    setZoom(1);
    rotate(0);
  });
  document.addEventListener("keydown", (e) => {
    if (e.target === input) return;
    if (e.key === "Escape") {
      if (inspector.classList.contains("offen")) setSheet(false);
      else if (element("buehne").classList.contains("erkundet"))
        element("erkunden").click();
    }
    if (e.key === "+") setZoom(zoom + 0.25);
    if (e.key === "-") setZoom(zoom - 0.25);
  });
  mobile.addEventListener("change", () => setSheet(false));
  new ResizeObserver(leaderLines).observe(document.querySelector(".bildraum"));
  if (active && mobile.matches) setSheet(true);
  refresh();
  for (const i of [1, poses.length - 1]) getPose(i).catch(() => {});
}

start().catch(() => {
  element("inhalt").textContent =
    "Die Beispielnotizen konnten nicht geladen werden. Bitte lade die Seite erneut.";
});
