const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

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

