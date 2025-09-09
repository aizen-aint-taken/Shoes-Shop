document.querySelectorAll("[data-include]").forEach(el => {
  const file = el.getAttribute("data-include");
  fetch(file)
    .then(res => res.text())
    .then(data => {
      el.innerHTML = data;

      // ✅ if this is products.html, also load products.js
      if (file.includes("products.html")) {
        const script = document.createElement("script");
        script.src = "js/products.js";
        document.body.appendChild(script);
      }
    });
});


function loadScript(src) {
  if (!document.querySelector(`script[src="${src}"]`)) {
    const script = document.createElement("script");
    script.src = src;
    document.body.appendChild(script);
  }
}