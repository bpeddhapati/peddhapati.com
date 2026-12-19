/* Shared by the inner pages (About Me, Photo Albums, Projects).
   Load it in <head>, so the header and footer are there when the page first draws. */

/* Top bar: edit it here and every inner page changes */
customElements.define("site-header", class extends HTMLElement {
  connectedCallback() {
    this.innerHTML =
      '<div class="bar">' +
        '<a class="mark" href="index.html">Bhaskar Peddhapati</a>' +
        '<a class="close" href="index.html">Close&nbsp;&nbsp;×</a>' +
      '</div>';
  }
});

/* Footer */
customElements.define("site-footer", class extends HTMLElement {
  connectedCallback() {
    this.innerHTML = '<footer><p class="label">© ' + new Date().getFullYear() + ' Bhaskar Peddhapati</p></footer>';
  }
});

/* Escape returns to the home page, unless the photo viewer is open (it closes itself) */
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && !document.body.classList.contains("lb-open")) location.href = "index.html";
});
