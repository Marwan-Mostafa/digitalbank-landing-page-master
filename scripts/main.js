const $ = (selector) => document.querySelector(selector);

/* Phone menu */
const menu = $("#menu");
const menuToggle = $("#menu-toggle");

const setMenu = (open) => {
    menu.toggleAttribute("data-open", open);
    menuToggle.setAttribute("aria-expanded", open);
};

menuToggle.addEventListener("click", () => setMenu(!menu.hasAttribute("data-open")));

/* A link, or the dimmed area around the card, closes the menu. */
menu.addEventListener("click", (event) => {
    if (event.target === menu || event.target.closest("a")) setMenu(false);
});

document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !menu.hasAttribute("data-open")) return;
    setMenu(false);
    menuToggle.focus();
});

/* Invite dialog */
const dialog = $("#invite-dialog");
const form = $("#invite-form");
const status = $("#form-status");

document.querySelectorAll("[data-invite]").forEach((button) => {
    button.addEventListener("click", () => {
        status.textContent = "";
        dialog.showModal();
    });
});

$("#dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => event.target === dialog && dialog.close());

/* The browser checks the fields. There is no server, so say so. */
form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.reset();
    status.textContent = "Thank you! This is a demo site, so your request was not sent anywhere.";
    status.scrollIntoView({ block: "nearest" });
});
