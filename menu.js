const tabs = document.querySelectorAll(".tab");
const cards = document.querySelectorAll(".menu-card");
const cartCount = document.getElementById("cart-count");
const search = document.getElementById("search");
let totalCartCount = 0;

// ===== Category Filter =====
tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelector(".tab.active").classList.remove("active");
    tab.classList.add("active");
    const category = tab.dataset.category;
    cards.forEach(card => {
      card.style.display = category === "all" || card.classList.contains(category)
        ? "block" : "none";
    });
  });
});

// ===== Modal =====
const modal = document.createElement("div");
modal.classList.add("modal");
modal.innerHTML = `
  <div class="modal-content">
    <span class="close-btn">&times;</span>
    <img id="modal-img" alt="Item Image">
    <h3 id="modal-title"></h3>
    <p id="modal-desc"></p>
    <span class="price" id="modal-price"></span>
    <button class="add-to-cart" id="modal-add">Add to Cart</button>
    <button class="back-btn" id="back-btn">Back to Menu</button>
  </div>
`;
document.body.appendChild(modal);

// ===== Image Viewer =====
const imageViewer = document.createElement("div");
imageViewer.classList.add("image-viewer");
imageViewer.innerHTML = `
  <img id="zoomed-img" alt="Zoomed Image">
  <div class="zoom-controls">
    <button id="zoom-in">+</button>
    <button id="zoom-out">−</button>
    <button id="back-preview">Back to Preview</button>
  </div>
`;
document.body.appendChild(imageViewer);

// ===== Popup Logic (Click Image → Preview) =====
cards.forEach(card => {
  const img = card.querySelector("img");
  const title = card.querySelector("h3");
  const addBtn = card.querySelector(".add-to-cart");

  // --- Open popup only when image or title is clicked ---
  img.addEventListener("click", () => openPopup(card));
  title.addEventListener("click", () => openPopup(card));

  // --- Handle normal add-to-cart ---
  addBtn.addEventListener("click", e => {
    e.stopPropagation(); // prevent triggering popup
    totalCartCount++;
    updateCart();

    // Convert to + / − buttons after adding once
    const controls = document.createElement("div");
    controls.classList.add("quantity-controls");
    const minus = document.createElement("button");
    minus.textContent = "−";
    const qty = document.createElement("span");
    qty.textContent = "1";
    const plus = document.createElement("button");
    plus.textContent = "+";
    controls.append(minus, qty, plus);
    addBtn.replaceWith(controls);

    plus.addEventListener("click", () => {
      qty.textContent = parseInt(qty.textContent) + 1;
      totalCartCount++;
      updateCart();
    });
    minus.addEventListener("click", () => {
      let count = parseInt(qty.textContent);
      if (count > 1) {
        qty.textContent = count - 1;
        totalCartCount--;
      } else {
        controls.replaceWith(addBtn);
        totalCartCount--;
      }
      updateCart();
    });
  });
});

// ===== Function to Open Popup =====
function openPopup(card) {
  const imgSrc = card.querySelector("img").src;
  const title = card.querySelector("h3").textContent;
  const desc = card.querySelector("p").textContent;
  const price = card.querySelector(".price").textContent;

  document.getElementById("modal-img").src = imgSrc;
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-desc").textContent = desc;
  document.getElementById("modal-price").textContent = price;
  modal.style.display = "flex";

  const modalAdd = document.getElementById("modal-add");
  modalAdd.textContent = "Add to Cart";
  modalAdd.replaceWith(modalAdd.cloneNode(true));
  const newAdd = document.getElementById("modal-add");

  newAdd.addEventListener("click", () => {
    const controls = document.createElement("div");
    controls.classList.add("quantity-controls");
    const minus = document.createElement("button");
    minus.textContent = "−";
    const qty = document.createElement("span");
    qty.textContent = "1";
    const plus = document.createElement("button");
    plus.textContent = "+";
    controls.append(minus, qty, plus);
    newAdd.replaceWith(controls);

    totalCartCount++;
    updateCart();

    plus.addEventListener("click", () => {
      qty.textContent = parseInt(qty.textContent) + 1;
      totalCartCount++;
      updateCart();
    });
    minus.addEventListener("click", () => {
      let count = parseInt(qty.textContent);
      if (count > 1) {
        qty.textContent = count - 1;
        totalCartCount--;
      } else {
        controls.replaceWith(newAdd);
        totalCartCount--;
      }
      updateCart();
    });
  });
}


// ===== Close / Back to Menu =====
modal.addEventListener("click", e => {
  if (e.target.classList.contains("modal") || e.target.classList.contains("close-btn") || e.target.id === "back-btn") {
    modal.style.display = "none";
  }
});

// ===== Zoom Image =====
const modalImg = document.getElementById("modal-img");
modalImg.addEventListener("click", () => {
  const zoomedImg = document.getElementById("zoomed-img");
  zoomedImg.src = modalImg.src;
  imageViewer.style.display = "flex";
  let scale = 1;

  document.getElementById("zoom-in").onclick = () => {
    scale += 0.2;
    zoomedImg.style.transform = `scale(${scale})`;
  };
  document.getElementById("zoom-out").onclick = () => {
    if (scale > 0.4) {
      scale -= 0.2;
      zoomedImg.style.transform = `scale(${scale})`;
    }
  };
  document.getElementById("back-preview").onclick = () => {
    imageViewer.style.display = "none";
    zoomedImg.style.transform = "scale(1)";
  };
});

// ===== Update Cart Count =====
function updateCart() {
  cartCount.textContent = totalCartCount;
}

// ===== Search Suggestions =====
const suggestionsBox = document.createElement("div");
suggestionsBox.classList.add("suggestions");
document.querySelector(".menu-filters").appendChild(suggestionsBox);

const allNames = Array.from(cards).map(card => card.querySelector("h3").textContent.toLowerCase());

search.addEventListener("input", () => {
  const query = search.value.toLowerCase();
  suggestionsBox.innerHTML = "";
  if (!query) {
    suggestionsBox.style.display = "none";
    return;
  }
  const matches = allNames.filter(name => name.includes(query));
  if (matches.length) {
    suggestionsBox.style.display = "block";
    matches.slice(0, 6).forEach(match => {
      const div = document.createElement("div");
      div.textContent = match.charAt(0).toUpperCase() + match.slice(1);
      div.addEventListener("click", () => {
        search.value = div.textContent;
        suggestionsBox.style.display = "none";
        filterItems(div.textContent.toLowerCase());
      });
      suggestionsBox.appendChild(div);
    });
  } else {
    suggestionsBox.style.display = "none";
  }
});

function filterItems(query) {
  cards.forEach(card => {
    const name = card.querySelector("h3").textContent.toLowerCase();
    card.style.display = name.includes(query) ? "block" : "none";
  });
}
