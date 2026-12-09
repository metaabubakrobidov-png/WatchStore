
"use strict";

// ========================================
// WATCHSTORE - PROFESSIONAL E-COMMERCE
// ========================================

const $ = id => document.getElementById(id);

const STORAGE = {
  cart: "watchstore_cart",
  wishlist: "watchstore_wishlist",
  theme: "watchstore_theme",
  language: "watchstore_language",
  orders: "watchstore_orders"
};

// ========================================
// PRODUCTS DATABASE
// ========================================

const products = [
  {
    id: 1, name: "Classic Gold", category: "men",
    price: 1250000, oldPrice: 1500000, badge: "TOP",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
    description: "Oltin rangli nafis korpus va minimalistik dizayn. Kundalik va maxsus tadbirlar uchun."
  },
  {
    id: 2, name: "Silver Elite", category: "men",
    price: 980000, oldPrice: 0, badge: "NEW",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=700",
    description: "Kumush rangli korpus, zamonaviy siferblat va qulay tasma."
  },
  {
    id: 3, name: "Royal Black", category: "luxury",
    price: 2450000, oldPrice: 2800000, badge: "SALE",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=700",
    description: "Qora rangdagi premium dizayn. O‘ziga xos uslubni yoqtiradiganlar uchun."
  },
  {
    id: 4, name: "Rose Elegance", category: "women",
    price: 1150000, oldPrice: 0, badge: "NEW",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=700",
    description: "Atirgul oltin rangidagi nafis ayollar soati."
  },
  {
    id: 5, name: "Sport Chrono", category: "sport",
    price: 890000, oldPrice: 1050000, badge: "SALE",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=700",
    description: "Faol hayot tarzi uchun zamonaviy sport soati."
  },
  {
    id: 6, name: "Diamond Lady", category: "women",
    price: 1850000, oldPrice: 0, badge: "PREMIUM",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=700",
    description: "Nozik bezaklar va nafis dizayn bilan yaratilgan ayollar soati."
  },
  {
    id: 7, name: "Urban Steel", category: "men",
    price: 1450000, oldPrice: 0, badge: "HOT",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=700",
    description: "Mustahkam po‘lat korpus va zamonaviy shahar uslubi."
  },
  {
    id: 8, name: "Midnight Pro", category: "luxury",
    price: 3200000, oldPrice: 3600000, badge: "SALE",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=700",
    description: "Hashamatli qora dizayn, yuqori darajadagi tashqi ko‘rinish."
  },
  {
    id: 9, name: "Golden Time", category: "women",
    price: 1350000, oldPrice: 0, badge: "NEW",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1548171915-e79a380a2a4b?w=700",
    description: "Oltin rang va nafis shakllar uyg‘unligi."
  },
  {
    id: 10, name: "Adventure X", category: "sport",
    price: 1100000, oldPrice: 1300000, badge: "SALE",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1506152983158-b4a74a01c721?w=700",
    description: "Sayohat va sport uchun qulay, dadil dizayndagi soat."
  },
  {
    id: 11, name: "Executive Silver", category: "men",
    price: 2100000, oldPrice: 0, badge: "PREMIUM",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=700",
    description: "Klassik uslub, kumush rangli korpus va nafis siferblat."
  },
  {
    id: 12, name: "Luna White", category: "women",
    price: 950000, oldPrice: 1150000, badge: "SALE",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=700",
    description: "Oq rangdagi nozik va zamonaviy ayollar soati."
  },
  {
    id: 13, name: "Titan Black", category: "luxury",
    price: 2750000, oldPrice: 0, badge: "TOP",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=700",
    description: "Premium ko‘rinish, qora korpus va kuchli xarakter."
  },
  {
    id: 14, name: "Active Runner", category: "sport",
    price: 750000, oldPrice: 900000, badge: "SALE",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1511370235399-1802cae1d32f?w=700",
    description: "Sport va kundalik foydalanish uchun qulay model."
  },
  {
    id: 15, name: "Rose Classic", category: "women",
    price: 1650000, oldPrice: 0, badge: "NEW",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1526045431048-f857369baa09?w=700",
    description: "Klassik dizayn va nafis pushti-oltin tus."
  },
  {
    id: 16, name: "Ocean Blue", category: "men",
    price: 1750000, oldPrice: 1950000, badge: "SALE",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=700",
    description: "Ko‘k siferblat va mustahkam korpus bilan ajralib turadi."
  },
  {
    id: 17, name: "Prestige Gold", category: "luxury",
    price: 4200000, oldPrice: 0, badge: "LUXURY",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=700",
    description: "Hashamatli ko‘rinish va alohida dizayn."
  },
  {
    id: 18, name: "Pink Diamond", category: "women",
    price: 2200000, oldPrice: 2500000, badge: "SALE",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=700",
    description: "Nafis va yorqin aksentlarga ega ayollar soati."
  },
  {
    id: 19, name: "Military Force", category: "sport",
    price: 1250000, oldPrice: 0, badge: "HOT",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1510017803434-a899398421b3?w=700",
    description: "Harbiy uslubdagi mustahkam va zamonaviy soat."
  },
  {
    id: 20, name: "Imperial Silver", category: "luxury",
    price: 3900000, oldPrice: 4500000, badge: "PREMIUM",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=700",
    description: "Klassik hashamat va zamonaviy nafislik uyg‘unligi."
  }
];

// ========================================
// STATE
// ========================================

function readStorage(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

let cart = readStorage(STORAGE.cart, []);
let wishlist = readStorage(STORAGE.wishlist, []);
let orders = readStorage(STORAGE.orders, []);
let activeCategory = "all";
let searchTerm = "";
let activeProduct = null;
let toastTimer;

let currentLanguage = localStorage.getItem(STORAGE.language) || "uz";

// ========================================
// HELPERS
// ========================================

function saveState() {
  localStorage.setItem(STORAGE.cart, JSON.stringify(cart));
  localStorage.setItem(STORAGE.wishlist, JSON.stringify(wishlist));
  localStorage.setItem(STORAGE.orders, JSON.stringify(orders));
}

function formatMoney(amount) {
  return new Intl.NumberFormat("uz-UZ").format(amount) + " so‘m";
}

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function getProduct(id) {
  return products.find(product => product.id === Number(id));
}

function saveAndRender() {
  saveState();
  renderCart();
  renderWishlist();
  renderProducts();
}

// ========================================
// PRODUCT RENDERING
// ========================================

function renderProducts() {
  let list = [...products];

  if (activeCategory !== "all") {
    list = list.filter(p => p.category === activeCategory);
  }

  if (searchTerm) {
    list = list.filter(p =>
      p.name.toLowerCase().includes(searchTerm) ||
      p.category.toLowerCase().includes(searchTerm) ||
      p.description.toLowerCase().includes(searchTerm)
    );
  }

  const sort = $("sortSelect").value;

  if (sort === "low") list.sort((a,b) => a.price - b.price);
  if (sort === "high") list.sort((a,b) => b.price - a.price);
  if (sort === "name") list.sort((a,b) => a.name.localeCompare(b.name));

  $("noProducts").classList.toggle("hidden", list.length !== 0);

  $("productsGrid").innerHTML = list.map(product => {
    const isFavorite = wishlist.includes(product.id);

    return `
      <article class="product-card">
        <div class="product-image">
          <img src="${product.image}" alt="${escapeHTML(product.name)}" loading="lazy">
          <span class="product-badge">${product.badge}</span>
          <button class="wish-btn ${isFavorite ? "active" : ""}"
            data-wishlist="${product.id}" aria-label="Sevimlilarga qo‘shish">
            ${isFavorite ? "♥" : "♡"}
          </button>
        </div>
        <div class="product-info">
          <span class="product-category">${product.category}</span>
          <h3>${escapeHTML(product.name)}</h3>
          <p>${escapeHTML(product.description)}</p>
          <div class="product-rating">★★★★★ <span>${product.rating}</span></div>
          <div class="product-bottom">
            <span class="product-price">${formatMoney(product.price)}</span>
            <button class="add-cart-btn" data-add="${product.id}">+ Savatcha</button>
          </div>
          <button class="text-link details-link" data-details="${product.id}">Batafsil ma'lumot →</button>
        </div>
      </article>
    `;
  }).join("");
}

// ========================================
// SEARCH / FILTER / SORT
// ========================================

$("searchInput").addEventListener("input", event => {
  searchTerm = event.target.value.trim().toLowerCase();
  renderProducts();
});

$("sortSelect").addEventListener("change", renderProducts);

$("categoryList").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  activeCategory = button.dataset.category;

  document.querySelectorAll(".category-btn").forEach(item => {
    item.classList.toggle("active", item === button);
  });

  renderProducts();
});

// ========================================
// CART
// ========================================

function addToCart(id) {
  const product = getProduct(id);
  if (!product) return;

  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ id: product.id, quantity: 1 });
  }

  saveState();
  renderCart();
  showToast(product.name + " savatchaga qo‘shildi!");
}

function changeQuantity(id, amount) {
  const item = cart.find(item => item.id === Number(id));
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(item => item.id !== Number(id));
  }

  saveAndRender();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== Number(id));
  saveAndRender();
  showToast("Mahsulot savatchadan olib tashlandi.");
}

function cartTotal() {
  return cart.reduce((sum, item) => {
    const product = getProduct(item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
}

function renderCart() {
  const count = cart.reduce((sum,item) => sum + item.quantity, 0);

  $("cartCount").textContent = count;
  $("drawerCount").textContent = `(${count})`;
  $("cartTotal").textContent = formatMoney(cartTotal());

  if (!cart.length) {
    $("cartItems").innerHTML = '<p class="empty-message">Savatchangiz hozircha bo‘sh.</p>';
    return;
  }

  $("cartItems").innerHTML = cart.map(item => {
    const product = getProduct(item.id);
    if (!product) return "";

    return `
      <div class="cart-item">
        <img src="${product.image}" alt="${escapeHTML(product.name)}">
        <div>
          <h4>${escapeHTML(product.name)}</h4>
          <small>${formatMoney(product.price)}</small>
          <div class="quantity">
            <button data-minus="${product.id}">−</button>
            <span>${item.quantity}</span>
            <button data-plus="${product.id}">+</button>
          </div>
        </div>
        <button class="remove-item" data-remove="${product.id}" title="O‘chirish">×</button>
      </div>
    `;
  }).join("");
}

// ========================================
// WISHLIST
// ========================================

function toggleWishlist(id) {
  id = Number(id);

  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(item => item !== id);
    showToast("Sevimlilardan olib tashlandi.");
  } else {
    wishlist.push(id);
    showToast("Sevimlilarga qo‘shildi!");
  }

  saveState();
  renderProducts();
  renderWishlist();
}

function renderWishlist() {
  $("wishCount").textContent = wishlist.length;
  $("wishlistDrawerCount").textContent = `(${wishlist.length})`;

  if (!wishlist.length) {
    $("wishlistItems").innerHTML =
      '<p class="empty-message">Sevimli mahsulotlaringiz hozircha yo‘q.</p>';
    return;
  }

  $("wishlistItems").innerHTML = wishlist.map(id => {
    const product = getProduct(id);
    if (!product) return "";

    return `
      <div class="cart-item">
        <img src="${product.image}" alt="${escapeHTML(product.name)}">
        <div>
          <h4>${escapeHTML(product.name)}</h4>
          <small>${formatMoney(product.price)}</small>
          <div class="quantity">
            <button data-wish-add="${product.id}">Savatchaga qo‘shish</button>
          </div>
        </div>
        <button class="remove-item" data-wish-remove="${product.id}">×</button>
      </div>
    `;
  }).join("");
}

// ========================================
// PRODUCT DETAILS
// ========================================

function openProductModal(id) {
  const product = getProduct(id);
  if (!product) return;

  activeProduct = product;

  $("productModalBody").innerHTML = `
    <div class="product-detail">
      <img src="${product.image}" alt="${escapeHTML(product.name)}">
      <div>
        <span class="product-category">${product.category}</span>
        <h2>${escapeHTML(product.name)}</h2>
        <div class="product-rating">★★★★★ ${product.rating}/5</div>
        <p>${escapeHTML(product.description)}</p>
        <strong>${formatMoney(product.price)}</strong>
        <button class="btn btn-yellow full-btn" data-modal-add="${product.id}">
          Savatchaga qo‘shish
        </button>
      </div>
    </div>
  `;

  openModal("productModal");
}

// ========================================
// DRAWERS AND MODALS
// ========================================

function openDrawer(drawerId) {
  closeDrawers();

  $(drawerId).classList.add("open");
  $("drawerOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeDrawers() {
  $("cartDrawer").classList.remove("open");
  $("wishlistDrawer").classList.remove("open");
  $("drawerOverlay").classList.remove("open");
  document.body.style.overflow = "";
}

function openModal(id) {
  $(id).classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModals() {
  document.querySelectorAll(".modal").forEach(modal => {
    modal.classList.remove("open");
  });

  document.body.style.overflow = "";
}

$("cartToggle").addEventListener("click", () => {
  renderCart();
  openDrawer("cartDrawer");
});

$("wishlistToggle").addEventListener("click", () => {
  renderWishlist();
  openDrawer("wishlistDrawer");
});

$("closeCart").addEventListener("click", closeDrawers);
$("closeWishlist").addEventListener("click", closeDrawers);
$("drawerOverlay").addEventListener("click", closeDrawers);

// ========================================
// GLOBAL CLICK HANDLER
// ========================================

document.addEventListener("click", event => {
  const add = event.target.closest("[data-add]");
  const favorite = event.target.closest("[data-wishlist]");
  const details = event.target.closest("[data-details]");
  const plus = event.target.closest("[data-plus]");
  const minus = event.target.closest("[data-minus]");
  const remove = event.target.closest("[data-remove]");
  const wishRemove = event.target.closest("[data-wish-remove]");
  const wishAdd = event.target.closest("[data-wish-add]");
  const modalAdd = event.target.closest("[data-modal-add]");

  if (add) addToCart(add.dataset.add);
  if (favorite) toggleWishlist(favorite.dataset.wishlist);
  if (details) openProductModal(details.dataset.details);

  if (plus) changeQuantity(plus.dataset.plus, 1);
  if (minus) changeQuantity(minus.dataset.minus, -1);
  if (remove) removeFromCart(remove.dataset.remove);

  if (wishRemove) {
    wishlist = wishlist.filter(id => id !== Number(wishRemove.dataset.wishRemove));
    saveState();
    renderProducts();
    renderWishlist();
    showToast("Sevimlilardan o‘chirildi.");
  }

  if (wishAdd) {
    addToCart(wishAdd.dataset.wishAdd);
  }

  if (modalAdd) {
    addToCart(modalAdd.dataset.modalAdd);
    closeModals();
  }

  if (event.target.closest("[data-close-modal]")) {
    closeModals();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeDrawers();
    closeModals();
  }
});

// ========================================
// CHECKOUT
// ========================================

$("checkoutBtn").addEventListener("click", () => {
  if (!cart.length) {
    showToast("Avval savatchaga mahsulot qo‘shing.");
    return;
  }

  $("checkoutTotal").textContent = formatMoney(cartTotal());
  closeDrawers();
  openModal("checkoutModal");
});

$("checkoutForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = $("orderName").value.trim();
  const phone = $("orderPhone").value.trim();
  const address = $("orderAddress").value.trim();

  if (name.length < 3 || phone.length < 9 || address.length < 5) {
    showToast("Ma'lumotlarni to‘g‘ri kiriting.");
    return;
  }

  if (!cart.length) {
    showToast("Savatcha bo‘sh.");
    closeModals();
    return;
  }

  const order = {
    id: Date.now(),
    name,
    phone,
    address,
    items: cart.map(item => {
      const product = getProduct(item.id);
      return {
        name: product.name,
        price: product.price,
        quantity: item.quantity
      };
    }),
    total: cartTotal(),
    date: new Date().toLocaleString("uz-UZ"),
    status: "Yangi buyurtma"
  };

  orders.unshift(order);
  cart = [];

  saveState();
  renderCart();
  renderProducts();
  renderWishlist();
  closeModals();

  $("checkoutForm").reset();

  showToast("Buyurtmangiz qabul qilindi! Rahmat.");
});

// ========================================
// DARK / LIGHT THEME
// ========================================

function applyTheme(theme) {
  document.body.classList.toggle("light", theme === "light");
  $("themeToggle").textContent = theme === "light" ? "☀" : "☾";
  localStorage.setItem(STORAGE.theme, theme);
}

applyTheme(localStorage.getItem(STORAGE.theme) || "dark");

$("themeToggle").addEventListener("click", () => {
  const theme = document.body.classList.contains("light") ? "dark" : "light";
  applyTheme(theme);
});

// ========================================
// MOBILE MENU
// ========================================

$("menuToggle").addEventListener("click", () => {
  $("navLinks").classList.toggle("open");
});

$("navLinks").addEventListener("click", event => {
  if (event.target.closest("a")) {
    $("navLinks").classList.remove("open");
  }
});

// ========================================
// LANGUAGE SYSTEM
// ========================================

const dictionaries = {
  uz: {
    home: "Bosh sahifa",
    products: "Soatlar",
    about: "Biz haqimizda",
    advantages: "Afzalliklar",
    contact: "Aloqa",
    cart: "Savatcha",
    shopNow: "Xarid qilish →",
    learnMore: "Batafsil",
    collection: "Bizning kolleksiyamiz"
  },
  ru: {
    home: "Главная",
    products: "Часы",
    about: "О нас",
    advantages: "Преимущества",
    contact: "Контакты",
    cart: "Корзина",
    shopNow: "Купить →",
    learnMore: "Подробнее",
    collection: "Наша коллекция"
  },
  en: {
    home: "Home",
    products: "Watches",
    about: "About Us",
    advantages: "Advantages",
    contact: "Contact",
    cart: "Cart",
    shopNow: "Shop Now →",
    learnMore: "Learn More",
    collection: "Our Collection"
  }
};

function applyLanguage(language) {
  const dictionary = dictionaries[language] || dictionaries.uz;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (dictionary[key]) element.textContent = dictionary[key];
  });

  document.documentElement.lang = language;
  $("languageSelect").value = language;

  currentLanguage = language;
  localStorage.setItem(STORAGE.language, language);
}

$("languageSelect").value = currentLanguage;
$("languageSelect").addEventListener("change", event => {
  applyLanguage(event.target.value);
  showToast("Til o‘zgartirildi.");
});

// ========================================
// NEWSLETTER AND CONTACT
// ========================================

$("newsletterForm").addEventListener("submit", event => {
  event.preventDefault();

  const email = $("newsletterEmail").value.trim();
  if (!email) return;

  showToast("Obuna bo‘lganingiz uchun rahmat!");
  $("newsletterForm").reset();
});

$("contactForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = $("contactName").value.trim();
  const email = $("contactEmail").value.trim();
  const message = $("contactMessage").value.trim();

  if (!name || !email || !message) {
    showToast("Barcha maydonlarni to‘ldiring.");
    return;
  }

  showToast("Xabaringiz qabul qilindi! (Demo rejim)");
  $("contactForm").reset();
});

// ========================================
// HEADER SCROLL
// ========================================

window.addEventListener("scroll", () => {
  $("header").style.boxShadow =
    window.scrollY > 30 ? "0 8px 25px #0005" : "none";
});

// ========================================
// INITIALIZE
// ========================================

function init() {
  renderProducts();
  renderCart();
  renderWishlist();
  applyTheme(localStorage.getItem(STORAGE.theme) || "dark");
  applyLanguage(currentLanguage);
}

init();
