const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");
menuToggle?.addEventListener("click", () => {
  const open = siteNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
siteNav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  siteNav.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
}));
const progress = document.getElementById("progress");
function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const amount = max > 0 ? (window.scrollY / max) * 100 : 0;
  if (progress) progress.style.width = `${amount}%`;
}
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();
document.getElementById("year").textContent = new Date().getFullYear();

const appLink = document.getElementById("appLink");
const appLinkNote = document.getElementById("appLinkNote");
const appUrl = window.SENTRIX_APP_URL;
if (appUrl && /^https:\/\/.+/i.test(appUrl) && !appUrl.includes("YOUR-RENDER-APP-URL")) {
  appLink.href = appUrl;
  appLinkNote.textContent = "Opens the Sentrix web application in a new tab.";
} else {
  appLink.href = "mailto:ayukun.jir@gmail.com?subject=Sentrix%20app%20link";
  appLinkNote.textContent = "The live app link will be connected here when the Render URL is ready.";
}
