
const menuBtn = document.getElementById("menuBtn");
const menuIcon = document.getElementById("menuIcon");
const menuPanel = document.getElementById("menuPanel");
const overlay = document.getElementById("overlay");

function openMenu() {
    document.body.classList.add("menu-open");

    menuBtn.setAttribute("aria-expanded", "true");
    menuBtn.setAttribute("aria-label", "Close navigation menu");

    menuPanel.setAttribute("aria-hidden", "false");
    menuPanel.inert = false;

    menuIcon.src = "./assets/images/icon-close.svg";
}

function closeMenu() {
    document.body.classList.remove("menu-open");

    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open navigation menu");

    menuPanel.setAttribute("aria-hidden", "true");
    menuPanel.inert = true;

    menuIcon.src = "./assets/images/icon-menu.svg";
}

menuBtn.addEventListener("click", () => {
    const isOpen = menuBtn.getAttribute("aria-expanded") === "true";

    if (isOpen) {
        closeMenu();
    } else {
        openMenu();
    }
});

overlay.addEventListener("click", closeMenu);

menuPanel.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" &&
        menuBtn.getAttribute("aria-expanded") === "true") {
        closeMenu();
        menuBtn.focus();
    }
});
