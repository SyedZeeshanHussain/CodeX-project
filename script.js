const products = [
  {
    id: 1,
    name: "Velvet Matte Lip Kit",
    price: 2450,
    image:
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 2,
    name: "Radiance Liquid Foundation",
    price: 3900,
    image:
      "https://images.unsplash.com/photo-1631730486572-33bcb3f74ef8?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 3,
    name: "Silk Touch Compact Powder",
    price: 2150,
    image:
      "https://images.unsplash.com/photo-1596704017254-9fd21f0f95bc?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 4,
    name: "Hydra Glow Serum",
    price: 4600,
    image:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=700&q=80",
  },
];

const cart = [];

const productGrid = document.getElementById("productGrid");
const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");
const orderForm = document.getElementById("orderForm");
const orderMessage = document.getElementById("orderMessage");

function formatPKR(amount) {
  return `PKR ${amount.toLocaleString("en-PK")}`;
}

function renderProducts() {
  productGrid.innerHTML = products
    .map(
      (product) => `
      <article class="product-card">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        <div class="product-content">
          <h3>${product.name}</h3>
          <p class="price">${formatPKR(product.price)}</p>
          <button class="btn btn-primary" data-id="${product.id}">Add to Cart</button>
        </div>
      </article>
    `
    )
    .join("");
}

function renderCart() {
  if (cart.length === 0) {
    cartItems.innerHTML = "<li>Your cart is empty.</li>";
    totalPrice.textContent = formatPKR(0);
    return;
  }

  cartItems.innerHTML = cart
    .map(
      (item) => `
      <li>
        <span>${item.name}</span>
        <strong>${formatPKR(item.price)}</strong>
      </li>
    `
    )
    .join("");

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  totalPrice.textContent = formatPKR(total);
}

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-id]");
  if (!button) {
    return;
  }

  const productId = Number(button.dataset.id);
  const selectedProduct = products.find((product) => product.id === productId);
  if (!selectedProduct) {
    return;
  }

  cart.push(selectedProduct);
  renderCart();
});

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (cart.length === 0) {
    orderMessage.textContent = "Please add at least one item to your cart before placing an order.";
    return;
  }

  const formData = new FormData(orderForm);
  const paymentMethod = formData.get("payment");
  const customerName = formData.get("fullname");

  orderMessage.textContent = `Thank you ${customerName}! Your order has been placed with ${paymentMethod}. Our team will contact you shortly for confirmation.`;

  cart.length = 0;
  orderForm.reset();
  renderCart();
});

renderProducts();
renderCart();
