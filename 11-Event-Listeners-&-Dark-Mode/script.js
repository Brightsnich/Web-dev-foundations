// const header = document.querySelector("#main-header");
// const tagline = document.querySelector("#tagline");

// tagline.textContent = "Available for freelance & full-stack projects";
// tagline.style.color = "#38bdf8";
// tagline.style.fontWeight = "bold";

// function setThemeAccent(color) {
//   header.style.borderBottom = `4px solid ${color}`;
//   tagline.style.color = color;
//   console.log(`Theme accent updated to ${color}`);
// }

// setThemeAccent("#38bdf8");

const themeBtn = document.querySelector("#theme-toggle");

themeBtn.addEventListener("click", handleMode);

function handleMode() {
  document.body.classList.toggle("dark-theme");

  const isDark = document.body.classList.contains("dark-theme");
  themeBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
}

const contactForm = document.querySelector("#contact-form");
const emailInput = document.querySelector("#email");
const formStatus = document.querySelector("#form-status");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  formStatus.textContent = `Thanks! We'll reach out to ${emailInput.value} soon`;
  formStatus.style.color = "#10b981";
  formStatus.style.marginTop = "0.75rem";

  emailInput.value = "";
});
