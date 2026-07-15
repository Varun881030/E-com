const products = [
  {
    name: "Wireless Headphones",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
  },

  {
    name: "Smart Watch",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12",
  },

  {
    name: "DSLR Camera",
    price: 499.99,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32",
  },

  {
    name: "Gaming Console",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3",
  },

  {
    name: "Bluetooth Speaker",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1589003077984-894e133dabab",
  },

  {
    name: "Shoes",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
  },
  {
    name: "Bag",
    price: 19.99,
    image:
      "https://plus.unsplash.com/premium_photo-1672883551967-ab11316526b4?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "Shirts",
    price: 35.69,
    image:
      "https://plus.unsplash.com/premium_photo-1723925110801-110c00d392a3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "Laptop",
    price: 192.99,
    image:
      "https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=1120&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "Jacket",
    price: 41.99,
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1036&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "Bottle",
    price: 12.99,
    image:
      "https://images.unsplash.com/photo-1569614552554-8b10446e35c8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "Iphone",
    price: 97.99,
    image:
      "https://images.unsplash.com/photo-1616410011236-7a42121dd981?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

let container = document.getElementById("products");
const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const cartBtnEl = document.querySelector(".cart-btn");

// Cart state: { [productName]: { product, qty } }
const cart = new Map();

const cartEl = document.getElementById("cart");
const cartOverlayEl = document.getElementById("cartOverlay");
const cartCloseBtnEl = document.getElementById("cartCloseBtn");

function setCartOpen(isOpen) {
  cartEl.classList.toggle("cart--open", isOpen);
  cartEl.setAttribute("aria-hidden", String(!isOpen));
}

function formatMoney(amount) {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
}

function renderCart() {
  const cartEntries = Array.from(cart.values());

  const totalQty = cartEntries.reduce((sum, item) => sum + item.qty, 0);
  if (cartCountEl) cartCountEl.textContent = String(totalQty);

  const subtotal = cartEntries.reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0,
  );

  const cartTotalEl = document.getElementById("cartTotal");
  const buyLinkEl = document.getElementById("buyLink");
  if (cartTotalEl) cartTotalEl.textContent = formatMoney(subtotal);

  if (cart.size === 0) {
    if (cartItemsEl) cartItemsEl.innerHTML = `<li>Cart is empty</li>`;
    if (buyLinkEl) buyLinkEl.classList.add("buy-link--disabled");
    return;
  }

  if (buyLinkEl) buyLinkEl.classList.remove("buy-link--disabled");

  const itemsHtml = cartEntries
    .sort((a, b) => a.product.name.localeCompare(b.product.name))
    .map(
      (entry) => `
        <li>
          <img src="${entry.product.image}?w=128" alt="${entry.product.name}">
          <div class="cart-meta">
            <span class="cart-name">${entry.product.name}</span>
            <span class="cart-price">Price: ${formatMoney(entry.product.price)}</span>
          </div>

          <span class="cart-qty">Qty: ${entry.qty}</span>

          <button
            class="cart-remove"
            type="button"
            data-action="remove"
            data-name="${entry.product.name}"
            aria-label="Remove ${entry.product.name} from cart"
          >
            ✕
          </button>
        </li>
      `,
    )
    .join("");

  if (cartItemsEl) cartItemsEl.innerHTML = itemsHtml;
}

function showProducts(items) {
  if (!container) return;

  container.innerHTML = items
    .map(
      (product) => `
<div class="product-card">
  <img src="${product.image}?w=500" alt="${product.name}">
  <div class="product-info">
    <h3>${product.name}</h3>
    <div class="price">$${product.price}</div>
    <button type="button" data-name="${product.name}" data-price="${product.price}">
      Add To Cart
    </button>
  </div>
</div>
`,
    )
    .join("");
}

showProducts(products);
renderCart();

const searchInputEl = document.getElementById("searchInput");

if (searchInputEl) {
  searchInputEl.addEventListener("input", (e) => {
    const search = e.target.value.toLowerCase().trim();

    const filtered = products.filter((product) =>
      product.name.toLowerCase().includes(search),
    );

    showProducts(filtered);
  });
}

// Event delegation so it works after search re-renders
container.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-name]");
  if (!btn) return;

  const name = btn.getAttribute("data-name");
  const product = products.find((p) => p.name === name);
  if (!product) return;

  const existing = cart.get(name);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.set(name, { product, qty: 1 });
  }

  renderCart();
  setCartOpen(true);
});

// Cart remove (event delegation)
cartItemsEl.addEventListener("click", (e) => {
  const btn = e.target.closest('button[data-action="remove"]');
  if (!btn) return;

  const name = btn.getAttribute("data-name");
  if (!name) return;

  const existing = cart.get(name);
  if (!existing) return;

  existing.qty -= 1;
  if (existing.qty <= 0) {
    cart.delete(name);
  }

  renderCart();
});

// Drawer open/close
if (cartBtnEl) {
  cartBtnEl.addEventListener("click", () => {
    setCartOpen(!cartEl.classList.contains("cart--open"));
  });
}

if (cartOverlayEl) {
  cartOverlayEl.addEventListener("click", () => setCartOpen(false));
}

if (cartCloseBtnEl) {
  cartCloseBtnEl.addEventListener("click", () => setCartOpen(false));
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setCartOpen(false);
});
