// Offline demo controls. Each example opens with its own typography.
const root = document.documentElement;
function toggle(selector, attribute, value, fallback) {
  const button = document.querySelector(selector);
  button.hidden = false;
  const sync = () => button.setAttribute("aria-pressed", String(root.getAttribute(attribute) === value));
  sync();
  button.addEventListener("click", () => {
    root.setAttribute(attribute, root.getAttribute(attribute) === value ? fallback : value);
    sync();
    markLocation();
  });
}
toggle("[data-theme-button]", "data-theme", "dark", "light");
toggle("[data-style-button]", "data-ed-style", "print", "default");

const links = Array.from(document.querySelectorAll(".ed-nav a[href^='#']"));
function markLocation() {
  const passed = links.filter(link => document.getElementById(link.hash.slice(1)).getBoundingClientRect().top <= 80);
  const atEnd = innerHeight + scrollY >= root.scrollHeight - 1;
  const target = links.find(link => link.hash === location.hash);
  const active = atEnd ? (target && !passed.includes(target) ? target : links.at(-1)) : passed.at(-1) || links[0];
  for (const link of links) {
    if (link === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
if (links.length) {
  markLocation();
  window.addEventListener("scroll", markLocation, { passive: true });
  window.addEventListener("resize", markLocation);
  window.addEventListener("hashchange", markLocation);
}

for (const button of document.querySelectorAll("[data-copy]")) {
  button.hidden = false;
  let reset;
  button.addEventListener("click", async () => {
    const code = button.closest("figure").querySelector("code");
    const label = button.querySelector("span");
    try {
      await navigator.clipboard.writeText(code.textContent);
      label.textContent = "Copied";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      label.textContent = "Selected";
    }
    clearTimeout(reset);
    reset = setTimeout(() => { label.textContent = "Copy"; }, 2000);
  });
}
