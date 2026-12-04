const products = [
  { id: 1, name: "Silk Draped Evening Midi", category: "women", price: 12500, size: "M", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80" },
  { id: 2, name: "Tailored Linen Overshirt", category: "men", price: 8900, size: "L", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80" },
  { id: 3, name: "Structured Wool Blazer", category: "women", price: 16800, size: "S", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80" },
  { id: 4, name: "Relaxed Pleated Trousers", category: "men", price: 9500, size: "XL", image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80" },
  { id: 5, name: "Organic Cotton Ribbed Tee", category: "essentials", price: 4200, size: "M", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80" },
  { id: 6, name: "Satin Slip Maxi Dress", category: "women", price: 14200, size: "S", image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80" },
  { id: 7, name: "Merino Knit Polo Shirt", category: "men", price: 7800, size: "L", image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=800&q=80" },
  { id: 8, name: "Minimalist Linen Tote", category: "essentials", price: 5500, size: "M", image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80" }
];

let bag = JSON.parse(localStorage.getItem('veloura_bag')) || [];
let wishlist = JSON.parse(localStorage.getItem('veloura_wishlist')) || [];
let currentCurrency = localStorage.getItem('veloura_currency') || 'LKR';
const usdRate = 305;

let currentShopCategory = 'all';
let currentSizeFilter = 'all';
let selectedProduct = null;
let chosenSize = 'M';
let chosenColor = 'Beige';

function formatPrice(lkrPrice) {
  if (currentCurrency === 'USD') {
    return `$${(lkrPrice / usdRate).toFixed(2)}`;
  }
  return `LKR ${lkrPrice.toLocaleString()}`;
}

function changeCurrency() {
  const select = document.getElementById('currency-select');
  if (select) {
    currentCurrency = select.value;
    localStorage.setItem('veloura_currency', currentCurrency);
  }
  renderProducts();
  renderShop();
  updateBagUI();
  updateWishlistUI();
  renderRecentlyViewed();
}

function createProductCard(product) {
  const isWishlisted = wishlist.some(item => item.id === product.id);
  return `
    <div class="product-card group cursor-pointer relative">
      <button onclick="toggleWishlistProduct(${product.id}, event)" class="absolute top-3 right-3 z-20 p-2 bg-white/80 rounded-full hover:bg-white transition">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ${isWishlisted ? 'text-red-500 fill-current' : 'text-black'}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </button>
      <div onclick="openQuickView(${product.id})" class="relative overflow-hidden bg-gray-100 aspect-[3/4] mb-4">
        <img src="${product.image}" alt="${product.name}" class="product-img w-full h-full object-cover transition-transform duration-700" />
        <div class="absolute bottom-4 left-4 right-4 py-3 bg-white/95 text-[#141413] text-xs uppercase tracking-[0.2em] font-medium text-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-[#141413] hover:text-white">
          Quick View / Select Size
        </div>
      </div>
      <p class="text-[11px] uppercase tracking-widest text-gray-400 mb-1">${product.category}</p>
      <h3 onclick="openQuickView(${product.id})" class="font-serif text-xl font-medium">${product.name}</h3>
      <p onclick="openQuickView(${product.id})" class="text-sm text-gray-700 mt-1">${formatPrice(product.price)}</p>
    </div>
  `;
}

// Mobile Menu
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  if (menu) menu.classList.toggle('hidden');
}

// Quick View Modal
function openQuickView(productId) {
  selectedProduct = products.find(p => p.id === productId);
  if (!selectedProduct) return;

  document.getElementById('qv-img').src = selectedProduct.image;
  document.getElementById('qv-category').textContent = selectedProduct.category;
  document.getElementById('qv-name').textContent = selectedProduct.name;
  document.getElementById('qv-price').textContent = formatPrice(selectedProduct.price);

  document.getElementById('quickview-modal').classList.remove('hidden');

  // Track Recently Viewed
  let viewed = JSON.parse(localStorage.getItem('veloura_viewed')) || [];
  if (!viewed.includes(productId)) {
    viewed.unshift(productId);
    if (viewed.length > 4) viewed.pop();
    localStorage.setItem('veloura_viewed', JSON.stringify(viewed));
  }
  renderRecentlyViewed();
}

function closeQuickView() {
  document.getElementById('quickview-modal').classList.add('hidden');
}

function selectSize(size, btn) {
  chosenSize = size;
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('bg-black', 'text-white'));
  btn.classList.add('bg-black', 'text-white');
}

function selectColor(color, btn) {
  chosenColor = color;
  document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('ring-2', 'ring-black'));
  btn.classList.add('ring-2', 'ring-black');
}

function confirmQuickViewBag() {
  if (!selectedProduct) return;
  const cartItem = {
    ...selectedProduct,
    name: `${selectedProduct.name} (${chosenSize} / ${chosenColor})`
  };
  bag.push(cartItem);
  saveAndUpdateBag();
  closeQuickView();
  toggleBag();
}

// Wishlist Logic
function toggleWishlistProduct(productId, event) {
  if (event) event.stopPropagation();
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const index = wishlist.findIndex(item => item.id === productId);
  if (index > -1) {
    wishlist.splice(index, 1);
  } else {
    wishlist.push(product);
  }
  localStorage.setItem('veloura_wishlist', JSON.stringify(wishlist));
  updateWishlistUI();
  renderProducts();
  renderShop();
}

function toggleWishlist() {
  const drawer = document.getElementById('wishlist-drawer');
  if (drawer) drawer.classList.toggle('hidden');
}

function updateWishlistUI() {
  const countEl = document.getElementById('wishlist-count');
  const itemsEl = document.getElementById('wishlist-items');
  if (countEl) countEl.textContent = wishlist.length;
  if (!itemsEl) return;

  if (wishlist.length === 0) {
    itemsEl.innerHTML = `<p class="text-sm text-gray-500 text-center py-10">Your wishlist is empty.</p>`;
    return;
  }

  itemsEl.innerHTML = wishlist.map((item) => `
    <div class="flex items-center justify-between border-b border-gray-100 pb-3">
      <div class="flex items-center space-x-3 cursor-pointer" onclick="openQuickView(${item.id}); toggleWishlist();">
        <img src="${item.image}" class="w-14 h-16 object-cover" />
        <div>
          <h4 class="font-serif text-base">${item.name}</h4>
          <p class="text-xs text-gray-500">${formatPrice(item.price)}</p>
        </div>
      </div>
      <button onclick="toggleWishlistProduct(${item.id})" class="text-xs text-red-500 hover:underline">Remove</button>
    </div>
  `).join('');
}

// Home Page Rendering
function renderProducts(filter = 'all') {
  const grid = document.getElementById('product-grid');
  if (!grid) return;
  const filtered = filter === 'all' ? products.slice(0, 4) : products.filter(p => p.category === filter);
  grid.innerHTML = filtered.map(createProductCard).join('');
}

function filterProducts(category) {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.remove('bg-[#141413]', 'text-white', 'border-[#141413]');
    btn.classList.add('border-gray-300');
  });
  event.target.classList.add('bg-[#141413]', 'text-white', 'border-[#141413]');
  renderProducts(category);
}

// Shop Page Rendering & Advanced Size/Search Filtering
function renderShop() {
  const shopGrid = document.getElementById('shop-grid');
  if (!shopGrid) return;

  let list = currentShopCategory === 'all' ? [...products] : products.filter(p => p.category === currentShopCategory);
  
  if (currentSizeFilter !== 'all') {
    list = list.filter(p => p.size === currentSizeFilter);
  }

  const searchTxt = document.getElementById('search-input')?.value.toLowerCase() || '';
  if (searchTxt) {
    list = list.filter(p => p.name.toLowerCase().includes(searchTxt));
  }

  const sortVal = document.getElementById('sort-select')?.value;
  if (sortVal === 'low-high') list.sort((a, b) => a.price - b.price);
  if (sortVal === 'high-low') list.sort((a, b) => b.price - a.price);

  shopGrid.innerHTML = list.length > 0 ? list.map(createProductCard).join('') : `<p class="col-span-full text-center text-gray-500 py-12">No matching apparel found.</p>`;
}

function filterShop(category, btnEl) {
  currentShopCategory = category;
  document.querySelectorAll('.shop-filter-btn').forEach(btn => {
    btn.classList.remove('bg-[#141413]', 'text-white', 'border-[#141413]');
    btn.classList.add('border-gray-300');
  });
  btnEl.classList.add('bg-[#141413]', 'text-white', 'border-[#141413]');
  renderShop();
}

function filterBySize(size) {
  currentSizeFilter = size;
  renderShop();
}

function sortShop() { renderShop(); }
function searchShop() { renderShop(); }

// Shopping Bag Functions
function toggleBag() {
  const drawer = document.getElementById('bag-drawer');
  if (drawer) drawer.classList.toggle('hidden');
}

function removeFromBag(index) {
  bag.splice(index, 1);
  saveAndUpdateBag();
}

function saveAndUpdateBag() {
  localStorage.setItem('veloura_bag', JSON.stringify(bag));
  updateBagUI();
}

function updateBagUI() {
  const countEl = document.getElementById('bag-count');
  const itemsEl = document.getElementById('bag-items');
  const subtotalEl = document.getElementById('bag-subtotal');
  
  if (countEl) countEl.textContent = bag.length;
  if (!itemsEl || !subtotalEl) return;

  if (bag.length === 0) {
    itemsEl.innerHTML = `<p class="text-sm text-gray-500 text-center py-10">Your bag is currently empty.</p>`;
    subtotalEl.textContent = formatPrice(0);
    return;
  }

  let total = 0;
  itemsEl.innerHTML = bag.map((item, idx) => {
    total += item.price;
    return `
      <div class="flex items-center justify-between border-b border-gray-100 pb-3">
        <div class="flex items-center space-x-3">
          <img src="${item.image}" class="w-14 h-16 object-cover" />
          <div>
            <h4 class="font-serif text-base">${item.name}</h4>
            <p class="text-xs text-gray-500">${formatPrice(item.price)}</p>
          </div>
        </div>
        <button onclick="removeFromBag(${idx})" class="text-xs text-red-500 hover:underline">Remove</button>
      </div>
    `;
  }).join('');

  subtotalEl.textContent = formatPrice(total);
}

// Promo Code Logic
function applyPromoCode() {
  const code = document.getElementById('promo-input').value.trim().toUpperCase();
  const msg = document.getElementById('promo-msg');
  if (code === 'VELOURA2026' || code === 'VELOURA10') {
    msg.classList.remove('hidden');
    msg.textContent = "10% Discount Applied Successfully!";
  } else {
    alert("Invalid promo code.");
  }
}

function checkoutWhatsApp() {
  if (bag.length === 0) return alert("Please add items to your bag first.");
  const phone = "94771234567";
  const itemsList = bag.map((item, i) => `${i + 1}. ${item.name} - ${formatPrice(item.price)}`).join('%0A');
  const total = bag.reduce((sum, item) => sum + item.price, 0);
  const message = `Hello VELOURA! I would like to place an order:%0A%0A${itemsList}%0A%0A*Total: ${formatPrice(total)}*`;
  window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
}

// Recently Viewed Rendering
function renderRecentlyViewed() {
  const grid = document.getElementById('recently-viewed-grid');
  if (!grid) return;
  const viewedIds = JSON.parse(localStorage.getItem('veloura_viewed')) || [];
  const viewedProducts = products.filter(p => viewedIds.includes(p.id));
  
  if (viewedProducts.length === 0) {
    grid.innerHTML = `<p class="col-span-full text-center text-gray-400 text-xs uppercase tracking-widest">No recently viewed items yet.</p>`;
    return;
  }
  grid.innerHTML = viewedProducts.map(createProductCard).join('');
}

// Newsletter Popup Trigger
setTimeout(() => {
  const modal = document.getElementById('newsletter-modal');
  if (modal && !localStorage.getItem('veloura_newsletter_shown')) {
    modal.classList.remove('hidden');
    localStorage.setItem('veloura_newsletter_shown', 'true');
  }
}, 3000);

function closeNewsletter() {
  const modal = document.getElementById('newsletter-modal');
  if (modal) modal.classList.add('hidden');
}

document.addEventListener('DOMContentLoaded', () => {
  const currencySelect = document.getElementById('currency-select');
  if (currencySelect) currencySelect.value = currentCurrency;
  renderProducts();
  renderShop();
  updateBagUI();
  updateWishlistUI();
  renderRecentlyViewed();
});