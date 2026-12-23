// IUW Supermarket App Logic — 2,000 Products + Real Photos + Printable Bill

const REAL_PHOTOS = {
  "Fruits & Veg": [
    "https://images.unsplash.com/photo-1518635017498-87f514b751ba?w=400&q=80",
    "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400&q=80",
    "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&q=80",
    "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&q=80",
    "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&q=80"
  ],
  "Dairy & Eggs": [
    "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&q=80",
    "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&q=80",
    "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&q=80",
    "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80"
  ],
  "Bakery": [
    "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=80",
    "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80",
    "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80",
    "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=400&q=80"
  ],
  "Beverages": [
    "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=400&q=80",
    "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80",
    "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400&q=80",
    "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&q=80"
  ],
  "Snacks": [
    "https://images.unsplash.com/photo-1585647347384-2593bc35786b?w=400&q=80",
    "https://images.unsplash.com/photo-1511381939415-e44015466834?w=400&q=80",
    "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400&q=80",
    "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&q=80"
  ],
  "Household": [
    "https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=400&q=80",
    "https://images.unsplash.com/photo-1585421514738-01798e348b17?w=400&q=80",
    "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&q=80"
  ]
};

const BASE_ITEMS = [
  { name: "Fresh Strawberries", cat: "Fruits & Veg", basePrice: 650, unit: "250g" },
  { name: "Organic Avocados", cat: "Fruits & Veg", basePrice: 480, unit: "2 pcs" },
  { name: "Sweet Bananas", cat: "Fruits & Veg", basePrice: 320, unit: "1 kg" },
  { name: "Red Apples", cat: "Fruits & Veg", basePrice: 890, unit: "1 kg" },
  { name: "Green Salad Mix", cat: "Fruits & Veg", basePrice: 380, unit: "200g" },
  { name: "Fresh Whole Milk", cat: "Dairy & Eggs", basePrice: 540, unit: "1 L" },
  { name: "Farm Brown Eggs", cat: "Dairy & Eggs", basePrice: 620, unit: "10 pcs" },
  { name: "Cheddar Cheese", cat: "Dairy & Eggs", basePrice: 1250, unit: "200g" },
  { name: "Greek Yogurt", cat: "Dairy & Eggs", basePrice: 450, unit: "150g" },
  { name: "Butter Croissant", cat: "Bakery", basePrice: 290, unit: "2 pcs" },
  { name: "Multigrain Bread", cat: "Bakery", basePrice: 420, unit: "1 loaf" },
  { name: "Chocolate Cake Slice", cat: "Bakery", basePrice: 550, unit: "1 pc" },
  { name: "Orange Juice", cat: "Beverages", basePrice: 580, unit: "1 L" },
  { name: "Iced Green Tea", cat: "Beverages", basePrice: 260, unit: "500ml" },
  { name: "Cold Brew Coffee", cat: "Beverages", basePrice: 490, unit: "330ml" },
  { name: "Salted Popcorn", cat: "Snacks", basePrice: 220, unit: "100g" },
  { name: "Dark Chocolate Bar", cat: "Snacks", basePrice: 750, unit: "100g" },
  { name: "Roasted Mixed Nuts", cat: "Snacks", basePrice: 1450, unit: "250g" },
  { name: "Dishwashing Liquid", cat: "Household", basePrice: 420, unit: "500ml" },
  { name: "Laundry Detergent", cat: "Household", basePrice: 1180, unit: "1 kg" }
];

const BRANDS = ["IUW Fresh", "Nature's Best", "Lanka Gold", "PureLife", "DailyChoice", "Royal Harvest", "EcoFarm", "PrimePack", "SunnyDay", "GreenValley"];

const CHOCOLATE_PHOTOS = [
  "https://images.unsplash.com/photo-1511381939415-e44015466834?w=400&q=80",
  "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=400&q=80",
  "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400&q=80",
  "https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=400&q=80"
];

const CAT_EMOJIS = {
  "Fruits & Veg": "🍓",
  "Dairy & Eggs": "🥛",
  "Bakery": "🥐",
  "Beverages": "🧃",
  "Snacks": "🍿",
  "Household": "🧹"
};

// Generate 2,000 Supermarket Products
const PRODUCTS = [];
for (let i = 0; i < 2000; i++) {
  const base = BASE_ITEMS[i % BASE_ITEMS.length];
  const brand = BRANDS[Math.floor(i / BASE_ITEMS.length) % BRANDS.length];
  const variant = Math.floor(i / (BASE_ITEMS.length * BRANDS.length)) + 1;
  const isChoc = base.name.toLowerCase().includes("chocolate");
  const photos = isChoc ? CHOCOLATE_PHOTOS : REAL_PHOTOS[base.cat];
  const img = photos[i % photos.length];
  const emoji = isChoc ? "🍫" : (CAT_EMOJIS[base.cat] || "🛒");
  const price = Math.max(100, Math.min(2500, base.basePrice + ((i % 7) - 3) * 35));

  PRODUCTS.push({
    id: i + 1,
    name: `${brand} ${base.name}${variant > 1 ? ` #${variant}` : ""}`,
    cat: base.cat,
    price,
    unit: base.unit,
    img,
    emoji
  });
}

let selectedCategory = "All";
let maxPrice = 2500;
let searchQuery = "";
let sortBy = "default";
let visibleLimit = 40;
let cart = [];
let discountPct = 0;
let manualDiscountPct = null;

const productGrid = document.getElementById("product-grid");
const itemCountEl = document.getElementById("item-count");
const activeCatTitle = document.getElementById("active-cat-title");
const priceSlider = document.getElementById("price-slider");
const priceValue = document.getElementById("price-value");
const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("sort-select");
const loadMoreBtn = document.getElementById("load-more-btn");

const cartDrawer = document.getElementById("cart-drawer");
const cartOverlay = document.getElementById("cart-overlay");
const cartItemsEl = document.getElementById("cart-items");

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  setupFilters();
  setupCart();
});

function setupFilters() {
  document.querySelectorAll(".cat-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      selectedCategory = btn.dataset.cat;
      activeCatTitle.textContent = btn.textContent;
      visibleLimit = 40;
      renderProducts();
    });
  });

  priceSlider.addEventListener("input", (e) => {
    maxPrice = Number(e.target.value);
    priceValue.textContent = `Rs. ${maxPrice.toLocaleString()}`;
    visibleLimit = 40;
    renderProducts();
  });

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    visibleLimit = 40;
    renderProducts();
  });

  sortSelect.addEventListener("change", (e) => {
    sortBy = e.target.value;
    renderProducts();
  });

  loadMoreBtn.addEventListener("click", () => {
    visibleLimit += 40;
    renderProducts();
  });
}

function renderProducts() {
  let filtered = PRODUCTS.filter(p => {
    const matchCat = selectedCategory === "All" || p.cat === selectedCategory;
    const matchPrice = p.price <= maxPrice;
    const matchSearch = p.name.toLowerCase().includes(searchQuery) || p.cat.toLowerCase().includes(searchQuery);
    return matchCat && matchPrice && matchSearch;
  });

  if (sortBy === "low-high") filtered.sort((a, b) => a.price - b.price);
  if (sortBy === "high-low") filtered.sort((a, b) => b.price - a.price);
  if (sortBy === "name") filtered.sort((a, b) => a.name.localeCompare(b.name));

  itemCountEl.textContent = `${filtered.length.toLocaleString()} products`;

  if (filtered.length === 0) {
    productGrid.innerHTML = `<p style="color:#64748b;grid-column:1/-1;text-align:center;padding:40px;">No products match your filter. Try increasing the max price!</p>`;
    loadMoreBtn.classList.add("hidden");
    return;
  }

  const slice = filtered.slice(0, visibleLimit);
  if (filtered.length > visibleLimit) {
    loadMoreBtn.classList.remove("hidden");
    loadMoreBtn.textContent = `Load More (${filtered.length - visibleLimit} remaining) ↓`;
  } else {
    loadMoreBtn.classList.add("hidden");
  }

  productGrid.innerHTML = slice.map((p, idx) => `
    <div class="product-card" style="animation-delay:${Math.min(idx * 0.02, 0.4)}s">
      <div>
        <img class="product-img" src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.outerHTML='<div class=\\'offline-anim-img\\'>${p.emoji}</div>'" />
        <div class="product-cat">${p.cat}</div>
        <h3 class="product-title">${p.name}</h3>
        <div class="product-unit">${p.unit}</div>
      </div>
      <div class="product-bottom">
        <span class="product-price">Rs. ${p.price.toLocaleString()}</span>
        <button class="add-btn" onclick="addToCart(${p.id})">+ Add</button>
      </div>
    </div>
  `).join("");
}

function addToCart(id) {
  const prod = PRODUCTS.find(p => p.id === id);
  if (!prod) return;
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id: prod.id, name: prod.name, price: prod.price, qty: 1 });
  }
  updateCartUI();
  const badge = document.getElementById("cart-badge");
  badge.classList.remove("pop");
  void badge.offsetWidth;
  badge.classList.add("pop");
  showToast(`✅ ${prod.name} added to cart!`);
}

function showToast(msg) {
  let toast = document.getElementById("iuw-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "iuw-toast";
    toast.style.cssText = "position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#10b981;color:#fff;padding:10px 20px;border-radius:999px;font-weight:700;box-shadow:0 8px 20px rgba(16,185,129,0.35);z-index:200;transition:opacity 0.3s;";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = "1";
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => { toast.style.opacity = "0"; }, 1800);
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(c => c.id !== id);
  }
  updateCartUI();
}

function setupCart() {
  const openCart = () => {
    cartDrawer.classList.add("open");
    cartOverlay.classList.remove("hidden");
  };
  const closeCart = () => {
    cartDrawer.classList.remove("open");
    cartOverlay.classList.add("hidden");
  };

  document.getElementById("cart-toggle-btn").addEventListener("click", openCart);
  document.getElementById("close-cart-btn").addEventListener("click", closeCart);
  cartOverlay.addEventListener("click", closeCart);

  document.getElementById("apply-promo-btn").addEventListener("click", () => {
    const raw = document.getElementById("custom-discount-pct").value.trim();
    if (raw === "") {
      manualDiscountPct = null;
      updateCartUI();
      return;
    }
    const val = Number(raw);
    if (val >= 0 && val <= 100) {
      manualDiscountPct = val;
      updateCartUI();
      showToast(`🎉 ${val}% Custom Discount Applied!`);
    } else {
      alert("Enter a valid discount between 0 and 100%");
    }
  });

  document.getElementById("checkout-btn").addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Your basket is empty!");
      return;
    }
    const custName = document.getElementById("cust-name").value.trim() || "Walk-in Customer";
    const custId = document.getElementById("cust-id").value.trim() || `IUW-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = new Date().toLocaleString();
    const total = document.getElementById("cart-total").textContent;
    const discText = document.getElementById("cart-discount").textContent;
    const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const bonusPts = Math.floor(subtotal / 100);

    const lines = cart.map(i => `<div style="display:flex;justify-content:space-between;margin-bottom:4px;"><span>${i.name} × ${i.qty}</span><strong>Rs. ${(i.price * i.qty).toLocaleString()}</strong></div>`).join("");

    document.getElementById("receipt-details").innerHTML = `
      <div style="margin-bottom:10px;border-bottom:1px dashed #cbd5e1;padding-bottom:8px;">
        <div><strong>IUW Supermarket — Official Bill</strong></div>
        <div>Customer: <strong>${custName}</strong></div>
        <div>Customer ID: <strong>${custId}</strong></div>
        <div style="font-size:0.8rem;color:#64748b;">Date: ${now}</div>
      </div>
      ${lines}
      <hr style="margin:10px 0;border:none;border-top:1px dashed #cbd5e1;">
      ${discountPct > 0 ? `<div style="display:flex;justify-content:space-between;color:#ec4899;"><span>Discount (${discountPct}%)</span><strong>${discText}</strong></div>` : ""}
      <div style="display:flex;justify-content:space-between;color:#f59e0b;font-weight:700;margin-top:4px;"><span>🎁 Bonus Points Earned:</span><strong>+${bonusPts} pts</strong></div>
      <div style="display:flex;justify-content:space-between;font-size:1.1rem;margin-top:6px;"><span>Total Paid:</span><strong>${total}</strong></div>
    `;
    closeCart();
    document.getElementById("receipt-modal").classList.remove("hidden");
    cart = [];
    discountPct = 0;
    manualDiscountPct = null;
    updateCartUI();
  });

  document.getElementById("print-bill-btn").addEventListener("click", () => {
    window.print();
  });

  document.getElementById("close-receipt-btn").addEventListener("click", () => {
    document.getElementById("receipt-modal").classList.add("hidden");
  });
}

function updateCartUI() {
  const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  // Auto-calculate discount based on subtotal (unless manually overridden)
  if (manualDiscountPct !== null) {
    discountPct = manualDiscountPct;
  } else if (subtotal >= 5000) {
    discountPct = 15;
  } else if (subtotal >= 3000) {
    discountPct = 10;
  } else if (subtotal >= 1500) {
    discountPct = 5;
  } else {
    discountPct = 0;
  }

  const discount = Math.round(subtotal * (discountPct / 100));
  const delivery = subtotal === 0 ? 0 : (subtotal >= 3000 ? 0 : 250);
  const total = subtotal - discount + delivery;

  document.getElementById("cart-badge").textContent = totalQty;
  document.getElementById("nav-total").textContent = `Rs. ${total.toLocaleString()}`;
  document.getElementById("cart-subtotal").textContent = `Rs. ${subtotal.toLocaleString()}`;
  document.getElementById("cart-delivery").textContent = delivery === 0 ? "FREE" : `Rs. ${delivery}`;
  document.getElementById("cart-total").textContent = `Rs. ${total.toLocaleString()}`;

  const discountRow = document.getElementById("discount-row");
  if (discountPct > 0 && discount > 0) {
    discountRow.classList.remove("hidden");
    discountRow.querySelector("span").textContent = `Discount (${discountPct}%)`;
    document.getElementById("cart-discount").textContent = `- Rs. ${discount.toLocaleString()}`;
  } else {
    discountRow.classList.add("hidden");
  }

  const pct = Math.min(100, Math.round((subtotal / 3000) * 100));
  document.getElementById("delivery-bar").style.width = `${pct}%`;
  const deliveryMsg = document.getElementById("delivery-msg");
  const bonusPts = Math.floor(subtotal / 100);
  if (subtotal >= 3000) {
    deliveryMsg.innerHTML = `🎉 <strong>FREE Delivery</strong> unlocked! | 🎁 Bonus: <strong>+${bonusPts} pts</strong>`;
  } else {
    deliveryMsg.innerHTML = `Add <strong>Rs. ${(3000 - subtotal).toLocaleString()}</strong> for FREE delivery | 🎁 Bonus: <strong>+${bonusPts} pts</strong>`;
  }

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p style="text-align:center;color:#94a3b8;margin-top:40px;">Your basket is empty. Add some fresh items!</p>`;
  } else {
    cartItemsEl.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong>
          <div style="font-size:0.82rem;color:#64748b;">Rs. ${item.price.toLocaleString()} each</div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
          <strong>${item.qty}</strong>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
    `).join("");
  }
}
