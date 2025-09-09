const products = [
  { id: 1, name: "Laptop", price: 1200, image: "https://via.placeholder.com/150" },
  { id: 2, name: "Headphones", price: 150, image: "https://via.placeholder.com/150" },
  { id: 3, name: "Smartphone", price: 800, image: "https://via.placeholder.com/150" },
  { id: 4, name: "Keyboard", price: 50, image: "https://via.placeholder.com/150" }
];

// ---------- Cart ----------
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ---------- DOM Elements ----------
const productList = document.getElementById("product-list");
const cartContainer = document.getElementById("cart");
const totalElement = document.getElementById("total");
const searchInput = document.getElementById("search");

// ---------- Display Products ----------
const displayProducts = (items) => {
  productList.innerHTML = items.map(p => `
    <div class="product">
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>$${p.price}</p>
      <button class="add-btn" onclick="addToCart(${p.id})">Add to Cart</button>
    </div>
  `).join("");
};
displayProducts(products);

// ---------- Add to Cart ----------
const addToCart = (id) => {
  const product = products.find(p => p.id === id);
  const item = cart.find(c => c.id === id);

  if (item) {
    item.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  renderCart();
  alert(`${product.name} added to cart! ✅`);
};

// ---------- Render Cart ----------
const renderCart = () => {
  cartContainer.innerHTML = cart.map(item => `
    <div class="cart-item">
      <h4>${item.name}</h4>
      <p>Price: $${item.price}</p>
      <p>Quantity: ${item.quantity}</p>
      <p>Subtotal: $${item.price * item.quantity}</p>
      <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
      <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
      <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
    </div>
  `).join("");

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  totalElement.textContent = `Total: $${total}`;
};

// ---------- Update Quantity ----------
const updateQuantity = (id, change) => {
  const item = cart.find(c => c.id === id);
  if (!item) return;

  item.quantity += change;
  if (item.quantity <= 0) {
    cart = cart.filter(c => c.id !== id);
  }

  saveCart();
  renderCart();
};

// ---------- Remove From Cart ----------
const removeFromCart = (id) => {
  cart = cart.filter(c => c.id !== id);
  saveCart();
  renderCart();
};

// ---------- Save Cart to Local Storage ----------
const saveCart = () => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

// ---------- Search Products (Bonus) ----------
searchInput.addEventListener("input", (e) => {
  const keyword = e.target.value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(keyword));
  displayProducts(filtered);
});

// ---------- Initial Render ----------
renderCart();