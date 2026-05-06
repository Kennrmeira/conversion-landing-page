const ctaButton = document.getElementById("ctaButton");
const form = document.getElementById("leadForm");

ctaButton.addEventListener("click", () => {
  trackEvent("cta_click", {
    button_location: "hero",
  });
});

form.addEventListener("submit", () => {
  trackEvent("lead_submit");
});
