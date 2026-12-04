const controls = [...document.querySelectorAll("nav a")];
const views = [...document.querySelectorAll("figure")];

function showView() {
  const selection =
    controls.find((control) => control.hash === location.hash) || controls[0];
  for (const control of controls) {
    if (control === selection) control.setAttribute("aria-current", "page");
    else control.removeAttribute("aria-current");
  }
  for (const view of views) view.hidden = "#" + view.id !== selection.hash;
  document.title = "B.R.A.I.N. · Karte — " + selection.textContent;
}

for (const control of controls) {
  control.addEventListener("click", (event) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      event.shiftKey
    )
      return;
    event.preventDefault();
    if (location.hash !== control.hash)
      history.pushState(null, "", control.hash);
    showView();
  });
}
window.addEventListener("hashchange", showView);
window.addEventListener("popstate", showView);
showView();
