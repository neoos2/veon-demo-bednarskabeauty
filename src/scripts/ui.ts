// Header state over the hero, phone action bar, mobile menu, the hero frame "lighting up".
// Content of the first screen never waits for this script.
const header = document.querySelector<HTMLElement>("[data-header]");
const bar = document.querySelector<HTMLElement>("[data-action-bar]");
const toggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
const nav = document.getElementById("site-nav");
const root = document.documentElement;

// Light the mirror frame of the first screen right after load (only the frame lines move).
requestAnimationFrame(() => requestAnimationFrame(() => {
  document.querySelectorAll<HTMLElement>(".frame--hero").forEach((f) => f.classList.add("is-lit"));
}));

// Track the hero's action buttons (not the whole hero): once they leave the screen, the bar and the light header take over.
const heroActions = document.querySelector<HTMLElement>("[data-hero-actions]");
function setPast(past: boolean): void {
  header?.classList.toggle("is-solid", past);
  bar?.classList.toggle("is-shown", past);
}
function checkNow(): void {
  if (!heroActions || !header) return;
  setPast(heroActions.getBoundingClientRect().bottom <= header.offsetHeight + 1);
}
if (heroActions && header && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(([entry]) => {
    setPast(!entry.isIntersecting && entry.boundingClientRect.top < header.offsetHeight + 1);
  }, { rootMargin: `-${header.offsetHeight + 1}px 0px 0px 0px`, threshold: 0 });
  io.observe(heroActions);
  // Anchor jumps (#services etc.): switch at once, without waiting for the observer.
  const pastHero = (hash: string): boolean => hash.length > 1 && !["#hero", "#top", "#main"].includes(hash);
  window.addEventListener("hashchange", () => { if (pastHero(location.hash)) setPast(true); });
  document.addEventListener("click", (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    if (a && pastHero(a.getAttribute("href") || "")) setPast(true);
  });
  if (pastHero(location.hash)) setPast(true); else checkNow();
  window.addEventListener("scrollend", checkNow);
} else {
  setPast(true);
}

function setMenu(open: boolean): void {
  if (!toggle) return;
  toggle.setAttribute("aria-expanded", String(open));
  root.classList.toggle("menu-open", open);
  if (bar) bar.inert = open;
}
toggle?.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
nav?.addEventListener("click", (e) => {
  const t = e.target as HTMLElement;
  if (t.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && root.classList.contains("menu-open")) { setMenu(false); toggle?.focus(); }
});
window.matchMedia("(min-width: 1024px)").addEventListener("change", (m) => { if (m.matches) setMenu(false); });
