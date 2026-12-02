// ===== Mobile menu: show/hide the links when the ☰ button is tapped =====
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("open");
  });
}

// ===== Footer year =====
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ===== Products page: filter buttons =====
const filterBtns = document.querySelectorAll(".filter-btn");
const products = document.querySelectorAll(".product");
filterBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    filterBtns.forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
    const type = btn.dataset.filter;
    products.forEach(function (p) {
      p.style.display = (type === "all" || p.dataset.type === type) ? "" : "none";
    });
  });
});

// ===== Products page: simple "Add to cart" counter (demo only, no real payment) =====
const cartCountEl = document.getElementById("cart-count");
let cartCount = 0;
document.querySelectorAll(".add-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    cartCount++;
    if (cartCountEl) cartCountEl.textContent = cartCount;
    btn.textContent = "Added ✓";
    setTimeout(function () { btn.textContent = "Add to cart"; }, 1200);
  });
});

// ===== Contact page: form (demo only — it does not send anything yet) =====
const form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = form.querySelector("#name").value.trim();
    document.getElementById("form-msg").textContent =
      "Thank you, " + (name || "friend") + "! (Demo only: this form does not send messages yet.)";
    form.reset();
  });
}
