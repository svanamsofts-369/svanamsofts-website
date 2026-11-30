const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Open menu');
}));
document.querySelector('#year').textContent = new Date().getFullYear();

// Official SvanamSOFTS artwork: use the exact owner-approved PNG masters.
const officialWordmarkPath = "assets/brand/approved-wordmark.png";
const officialAppIconPath = "assets/brand/approved-app-icon.png";
document.querySelectorAll(".brand").forEach(brand => {
  const home = brand.getAttribute("href") || "/";
  const label = brand.getAttribute("aria-label") || "SvanamSOFTS home";
  const image = document.createElement("img");
  image.className = "brand-logo";
  image.src = officialWordmarkPath;
  image.alt = "SVANAMSOFTS — Technology that moves business forward.";
  image.width = 1450;
  image.height = 265;
  image.addEventListener("error", () => {
    image.hidden = true;
    const fallback = document.createElement("span");
    fallback.className = "brand-fallback";
    fallback.textContent = "SVANAMSOFTS";
    brand.appendChild(fallback);
  }, { once: true });
  brand.setAttribute("aria-label", label);
  brand.replaceChildren(image);
});
const iconLink = document.createElement("link");
iconLink.rel = "icon";
iconLink.type = "image/png";
iconLink.href = officialAppIconPath;
document.head.appendChild(iconLink);
const touchIconLink = document.createElement("link");
touchIconLink.rel = "apple-touch-icon";
touchIconLink.href = officialAppIconPath;
document.head.appendChild(touchIconLink);
