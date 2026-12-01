/* Opsional (JavaScript tidak wajib di modul):
   1) filter kategori di halaman Collection
   2) pesan sukses di form Contact */

// ---- Filter Collection ----
const filterButtons = document.querySelectorAll(".filter button");
const productCards = document.querySelectorAll(".product-card[data-category]");

filterButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const target = btn.dataset.filter;
    filterButtons.forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
    productCards.forEach(function (card) {
      card.hidden = !(target === "all" || card.dataset.category === target);
    });
  });
});

// ---- Form Contact ----
const orderForm = document.getElementById("order-form");
if (orderForm) {
  const today = new Date().toISOString().split("T")[0];
  document.getElementById("delivery-date").min = today;

  orderForm.addEventListener("submit", function (e) {
    e.preventDefault();
    document.getElementById("form-status").textContent =
      "Thank you! We have received your message and will contact you soon.";
    orderForm.reset();
  });
}
