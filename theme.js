/* Applies the saved theme (light / dark) before the page paints; no saved choice = follow the device. */
try {
  const t = localStorage.getItem("hr_theme");
  if (t === "light" || t === "dark") document.documentElement.dataset.theme = t;
} catch (e) { /* storage blocked: follow the device */ }
