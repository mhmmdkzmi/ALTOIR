const cartKey = "altoir-enquiry-works";
const drawer = document.getElementById("drawer");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const count = document.getElementById("cartCount");
const openButton = document.getElementById("openCart");
const closeButton = document.getElementById("closeCart");
const sendLink = document.getElementById("sendEnquiry");
const accountDialog = document.getElementById("accountDialog");
const openAccountButton = document.getElementById("openAccount");
const closeAccountButton = document.getElementById("closeAccount");
const accountContent = accountDialog.querySelector(".account-dialog__content");
const signInPanel = document.getElementById("signInPanel");
const signUpPanel = document.getElementById("signUpPanel");
const accountFeedback = document.getElementById("accountFeedback");
const siteMenu = document.getElementById("siteMenu");
const openMenuButton = document.getElementById("openMenu");
const closeMenuButton = document.getElementById("closeMenu");
let cart = [];
let lastFocusedElement = null;

function readCart() {
  try {
    const stored = JSON.parse(localStorage.getItem(cartKey) || "[]");
    return Array.isArray(stored) ? stored.filter((item) => typeof item === "string") : [];
  } catch (error) {
    console.error("Could not read the ALTOIR enquiry bag from local storage.", error);
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(cartKey, JSON.stringify(cart));
  } catch (error) {
    console.error("Could not save the ALTOIR enquiry bag to local storage.", error);
  }
}

function updateEnquiryLink() {
  const subject = encodeURIComponent("ALTOIR artwork enquiry");
  const works = cart.length ? cart.join("\n") : "Please share available original works and acquisition details.";
  const body = encodeURIComponent(`I would like to enquire about:\n\n${works}\n\nPlease share availability and acquisition details.`);
  sendLink.href = `mailto:art@altoir.com?subject=${subject}&body=${body}`;
}

function renderCart() {
  count.textContent = cart.length;
  cartItems.replaceChildren();

  if (!cart.length) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "Your enquiry bag is empty.";
    cartItems.append(empty);
  } else {
    cart.forEach((name, index) => {
      const row = document.createElement("div");
      row.className = "cart-row";
      const label = document.createElement("span");
      label.textContent = name;
      const remove = document.createElement("button");
      remove.type = "button";
      remove.dataset.remove = String(index);
      remove.textContent = "Remove";
      row.append(label, remove);
      cartItems.append(row);
    });
  }

  updateEnquiryLink();
}

function openDrawer(trigger) {
  lastFocusedElement = trigger || document.activeElement;
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  overlay.classList.add("show");
  openButton.setAttribute("aria-expanded", "true");
  closeButton.focus();
}

function closeDrawer() {
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  overlay.classList.remove("show");
  openButton.setAttribute("aria-expanded", "false");
  if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
}

cart = readCart();
renderCart();

openButton.addEventListener("click", () => openDrawer(openButton));
closeButton.addEventListener("click", closeDrawer);
overlay.addEventListener("click", closeDrawer);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && drawer.classList.contains("open")) closeDrawer();
});

document.querySelectorAll("[data-add-work]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const name = link.dataset.addWork;
    if (!cart.includes(name)) cart.push(name);
    saveCart();
    renderCart();
    openDrawer(link);
  });
});

cartItems.addEventListener("click", (event) => {
  const remove = event.target.closest("[data-remove]");
  if (!remove) return;
  cart.splice(Number(remove.dataset.remove), 1);
  saveCart();
  renderCart();
});

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

window.addEventListener("storage", (event) => {
  if (event.key !== cartKey) return;
  cart = readCart();
  renderCart();
});

openMenuButton.addEventListener("click", () => {
  if (siteMenu.open) {
    siteMenu.close();
    return;
  }
  openMenuButton.setAttribute("aria-expanded", "true");
  openMenuButton.setAttribute("aria-label", "Close page menu");
  siteMenu.showModal();
  document.getElementById("siteMenuTitle").focus({ preventScroll: true });
});
closeMenuButton.addEventListener("click", () => siteMenu.close());
siteMenu.addEventListener("click", (event) => {
  if (event.target === siteMenu) siteMenu.close();
});
siteMenu.addEventListener("close", () => {
  openMenuButton.setAttribute("aria-expanded", "false");
  openMenuButton.setAttribute("aria-label", "Open page menu");
  openMenuButton.focus();
});

openAccountButton.addEventListener("click", () => {
  accountContent.scrollTop = 0;
  openAccountButton.setAttribute("aria-expanded", "true");
  accountDialog.showModal();
  accountContent.scrollTop = 0;
  document.getElementById("accountTitle").focus({ preventScroll: true });
});
closeAccountButton.addEventListener("click", () => accountDialog.close());
accountDialog.addEventListener("click", (event) => {
  if (event.target === accountDialog) accountDialog.close();
});
accountDialog.addEventListener("close", () => {
  openAccountButton.setAttribute("aria-expanded", "false");
  openAccountButton.focus();
});
accountDialog.querySelectorAll(".account-form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    accountFeedback.textContent = "Account sign-in and registration aren't connected yet. No information has been sent.";
  });
});
