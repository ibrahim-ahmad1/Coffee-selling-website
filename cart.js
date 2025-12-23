const cartContainer = document.getElementById("cart-items");
const emptyCart = document.getElementById("empty-cart");
const summary = document.getElementById("cart-summary");
const totalItems = document.getElementById("total-items");
const totalAmount = document.getElementById("total-amount");

// Load cart data
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Render cart
function renderCart() {
  cartContainer.innerHTML = "";

  // Always show suggestions (don’t hide)
  document.querySelector(".suggestions").style.display = "block";

  if (cart.length === 0) {
    emptyCart.style.display = "block";
    summary.style.display = "none";
    return;
  }

  emptyCart.style.display = "none";
  summary.style.display = "block";

  let total = 0;
  let count = 0;

  cart.forEach((item, index) => {
    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-info">
        <h4>${item.name}</h4>
        <p class="item-price">₹${item.price}</p>
      </div>
      <div class="cart-controls">
        <button class="minus">−</button>
        <span>${item.quantity}</span>
        <button class="plus">+</button>
      </div>
    `;
    cartContainer.appendChild(div);

    total += item.price * item.quantity;
    count += item.quantity;

    const plus = div.querySelector(".plus");
    const minus = div.querySelector(".minus");

    plus.addEventListener("click", () => {
      item.quantity++;
      saveCart();
      renderCart();
    });
    minus.addEventListener("click", () => {
      if (item.quantity > 1) item.quantity--;
      else cart.splice(index, 1);
      saveCart();
      renderCart();
    });
  });

  totalItems.textContent = count;
  totalAmount.textContent = total;
}

// Save and Update
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Suggestions
document.querySelectorAll(".add-suggestion").forEach(btn => {
  btn.addEventListener("click", () => {
    const parent = btn.closest(".suggestion-item");
    const name = parent.dataset.name;
    const price = parseInt(parent.dataset.price);
    const image = parent.querySelector("img").src;

    const existing = cart.find(i => i.name === name);
    if (existing) existing.quantity++;
    else cart.push({ name, price, image, quantity: 1 });

    saveCart();
    renderCart();

    // Keep suggestions visible
    document.querySelector(".suggestions").style.display = "block";
  });
});

// Go to Menu
document.getElementById("go-menu").addEventListener("click", () => {
  window.location.href = "menu.html";
});

// Checkout
document.getElementById("checkout").addEventListener("click", () => {
  window.location.href = "checkout.html";
});

renderCart();
