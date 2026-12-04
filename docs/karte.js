const notes = [...document.querySelectorAll("#inhalt article")];
const nodes = [...document.querySelectorAll(".knoten")];
const edges = [...document.querySelectorAll("[data-edge]")];
const defaultNote = "besprechung";

function renderNote() {
  const requested = location.hash.slice(1);
  const current = notes.some((note) => note.id === requested)
    ? requested
    : defaultNote;
  for (const note of notes) note.hidden = note.id !== current;
  for (const node of nodes)
    node.setAttribute("aria-current", String(node.hash === "#" + current));
  for (const edge of edges)
    edge.classList.toggle(
      "aktiv",
      edge.dataset.edge.split(" ").includes(current),
    );
  document.title =
    document.querySelector("#" + current + " h2").textContent +
    " · B.R.A.I.N. · Karte";
}

document.querySelector(".workbench").addEventListener("click", (event) => {
  const link = event.target.closest("a[href^='#']");
  if (
    !link ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  )
    return;
  event.preventDefault();
  if (link.hash !== location.hash) history.pushState(null, "", link.hash);
  renderNote();
  if (link.closest("nav"))
    document
      .querySelector(".knoten[aria-current='true']")
      .focus({ preventScroll: true });
});
document.documentElement.classList.add("enhanced");
window.addEventListener("popstate", renderNote);
window.addEventListener("hashchange", renderNote);
renderNote();
