try {
  if (localStorage.getItem("theme") === "light") {
    document.documentElement.classList.remove("dark");
  }
} catch {
  // Storage blocked: keep the default dark theme.
}
