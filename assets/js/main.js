document.documentElement.classList.add("js");

const menu = document.getElementById("menu");
const submenus = [...menu.querySelectorAll(".submenu-toggle")];
const expand = (button, open) => button.setAttribute("aria-expanded", String(open));
const isOpen = (button) => button.getAttribute("aria-expanded") === "true";
const closeSubmenus = (except) =>
  submenus.forEach((button) => button !== except && expand(button, false));
// Closing a submenu of the mobile menu moves the page. When this happens during
// a tap, the tap hits something else. Only the button may do it there.
const mobile = matchMedia("(max-width: 60em)");
const closeSubmenusOnDesktop = (except) => mobile.matches || closeSubmenus(except);

const menuToggle = document.querySelector(".menu-toggle");
menuToggle.addEventListener("click", () => expand(menuToggle, !isOpen(menuToggle)));

submenus.forEach((button) =>
  button.addEventListener("click", () => {
    closeSubmenus(button);
    expand(button, !isOpen(button));
  }),
);
// Hover and focus open a submenu, too. Do not show it on top of a clicked one.
["mouseover", "focusin"].forEach((type) =>
  menu.addEventListener(type, (event) =>
    closeSubmenusOnDesktop(event.target.closest("#menu > li")?.querySelector(".submenu-toggle")),
  ),
);
menu.addEventListener("keydown", (event) => {
  const open = submenus.find(isOpen);
  if (event.key === "Escape" && open) {
    expand(open, false);
    open.focus();
  }
});
menu.addEventListener("focusout", (event) => {
  if (event.relatedTarget && !menu.contains(event.relatedTarget)) {
    closeSubmenusOnDesktop();
  }
});
document.addEventListener("click", (event) => {
  // A link may only jump to another part of the page
  if (!event.target.closest(".submenu-toggle")) {
    closeSubmenusOnDesktop();
  }
});

// Nothing is loaded from the video provider before the click
document.querySelectorAll("a[data-player]").forEach((link) => {
  link.addEventListener("click", (event) => {
    // Opens the link in a new tab or window
    if (event.ctrlKey || event.metaKey || event.shiftKey) {
      return;
    }
    event.preventDefault();
    const player = document.createElement("iframe");
    player.src = link.dataset.player;
    player.title = link.dataset.title;
    player.allow = "autoplay; encrypted-media; fullscreen";
    player.className = "video";
    link.replaceWith(player);
    player.focus();
  });
});

// The service accepts each captcha once. A second click on the button would show
// the error page although the message was sent.
let sent = false;
const sendStatus = document.getElementById("send-status");
document.addEventListener("submit", (event) => {
  // The ALTCHA widget cancels the first submit until the captcha is solved
  if (event.defaultPrevented) {
    return;
  }
  if (sent) {
    event.preventDefault();
    sendStatus.textContent =
      "Die Nachricht wurde bereits abgeschickt. Um sie noch einmal zu senden, lade bitte die Seite neu.";
    return;
  }
  sent = true;
  sendStatus.textContent = "Die Nachricht wird gesendet …";
});

// A page restored by the back button still holds the already used captcha and the
// focus, which keeps a submenu open
window.addEventListener("pageshow", (event) => {
  if (event.persisted) {
    if (menu.contains(document.activeElement)) {
      document.activeElement.blur();
    }
    closeSubmenusOnDesktop();
    sent = false;
    if (sendStatus) {
      sendStatus.textContent = "";
    }
    document.querySelector("altcha-widget")?.reset();
  }
});
