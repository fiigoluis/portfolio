const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented) return;
    const link = event.target.closest("a");
    if (!link || link.target === "_blank" || link.hasAttribute("download")) return;

    const url = new URL(link.href, window.location.href);
    const isSamePage = url.origin === window.location.origin && url.pathname === window.location.pathname;
    if (isSamePage || url.protocol === "mailto:" || url.protocol === "tel:") return;

    event.preventDefault();
    document.body.classList.add("is-leaving");
    window.setTimeout(() => { window.location.href = url.href; }, 420);
  });
}

if (menuButton && siteNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

const logoList = document.querySelector(".logo-list");

if (logoList) {
  const logoTrack = document.createElement("div");
  const logoCopy = logoList.cloneNode(true);

  logoTrack.className = "logo-track";
  logoCopy.classList.add("logo-list-copy");
  logoCopy.setAttribute("aria-hidden", "true");
  logoList.parentNode.insertBefore(logoTrack, logoList);
  logoTrack.append(logoList, logoCopy);
}

