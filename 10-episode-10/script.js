const header = document.querySelector("#main-header");
const tagline = document.querySelector("#tagline");

tagline.textContent = "Available for freelance & full-stack projects";
tagline.style.color = "#38bdf8";
tagline.style.fontWeight = "bold";

function setThemeAccent(color) {
  header.style.borderBottom = `4px solid ${color}`;
  tagline.style.color = color;
  console.log(`Theme accent updated to ${color}`);
}

setThemeAccent("#38bdf8");
