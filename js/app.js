// Real High-Resolution Product Data
const CATALOG = [
  {
    id: 1,
    name: "Aurelia Chronograph Gold",
    category: "watches",
    price: 340,
    tag: "Bestseller",
    img: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80",
    desc: "18k gold-plated stainless steel case with a deep obsidian dial and Italian leather strap."
  },
  {
    id: 2,
    name: "Noir Minimalist Diver",
    category: "watches",
    price: 285,
    tag: "Limited",
    img: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=800&q=80",
    desc: "Matte black ceramic bezel with luminous hands and 200m water resistance."
  },
  {
    id: 3,
    name: "Solstice Aviator Frames",
    category: "eyewear",
    price: 165,
    tag: "Polarized",
    img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
    desc: "Ultra-lightweight titanium frame fitted with anti-reflective polarized lenses."
  },
  {
    id: 4,
    name: "Heritage Weekender Duffle",
    category: "leather",
    price: 420,
    tag: "Handcrafted",
    img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
    desc: "Full-grain vegetable-tanned leather travel bag with solid brass hardware."
  },
  {
    id: 5,
    name: "Eclipse Tortoise Sunglasses",
    category: "eyewear",
    price: 145,
    tag: "New Arrival",
    img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80",
    desc: "Hand-polished acetate frames offering 100% UVA/UVB protection."
  },
  {
    id: 6,
    name: "Executive Cardholder",
    category: "leather",
    price: 85,
    tag: "Essential",
    img: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
    desc: "Slim RFID-blocking leather wallet with 6 card slots and central cash pocket."
  }
];

let currentFilter = "all";
let bag = [{ id: 1, qty: 1 }];

const productsContainer = document.getElementById("productsContainer");
const bagCount = document.getElementById("bagCount");
const cartList = document.getElementById("cartList");
const cartTotal = document.getElementById("cartTotal");
const cartOverlay = document.getElementById("cartOverlay");
const quickModal = document.getElementById("quickModal");
const modalBody = document.getElementById("modalBody");
const toast = document.getElementById("toast");
const toastMsg = document.getElementById("toastMsg");

function triggerToast(text) {
  toastMsg.textContent = text;
  toast.classList.remove("translate-y-20", "opacity-0");
  setTimeout(() => toast.classList.add("translate-y-20", "opacity-0"), 2500);
}

function renderCatalog() {
  const filtered = currentFilter === "all"
    ? CATALOG
    : CATALOG.filter(item => item.category === currentFilter);

  productsContainer.innerHTML = filtered.map(item => `
    <div class="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/60 transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-2xl hover:shadow-amber-500/5">
      <div class="relative h-72 overflow-hidden bg-zinc-800">
        <img src="${item.img}" alt="${item.name}" class="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
        <div class="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent"></div>
        <span class="absolute left-4 top-4 rounded-full bg-zinc-950/80 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-400 backdrop-blur">
          ${item.tag}
        </span>
        <button onclick="openQuickView(${item.id})" class="absolute bottom-4 right-4 translate-y-12 rounded-full bg-white/90 p-2.5 text-zinc-950 opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-amber-400" title="Quick View">
          <i data-lucide="eye" class="h-4 w-4"></i>
        </button>
      </div>
      <div class="flex flex-1 flex-col justify-between p-6">
        <div>
          <p class="text-xs font-semibold uppercase tracking-widest text-zinc-500">${item.category}</p>
          <h3 class="font-serif-luxury mt-1 text-xl font-bold text-white">${item.name}</h3>
          <p class="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-400">${item.desc}</p>
        </div>
        <div class="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
          <span class="text-xl font-bold text-amber-400">$${item.price}</span>
          <button onclick="addToBag(${item.id})" class="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:bg-amber-500 hover:text-zinc-950">
            <i data-lucide="plus" class="h-3.5 w-3.5"></i> Add to Bag
          </button>
        </div>
      </div>
    </div>
  `).join("");

  if (window.lucide) window.lucide.createIcons();
}

function renderBag() {
  const totalItems = bag.reduce((acc, i) => acc + i.qty, 0);
  bagCount.textContent = totalItems;

  if (bag.length === 0) {
    cartList.innerHTML = `<div class="py-16 text-center text-sm text-zinc-500">Your shopping bag is currently empty.</div>`;
    document.getElementById("checkoutAction").disabled = true;
    cartTotal.textContent = "$0.00";
    return;
  }

  document.getElementById("checkoutAction").disabled = false;
  let totalAmount = 0;

  cartList.innerHTML = bag.map(entry => {
    const product = CATALOG.find(p => p.id === entry.id);
    totalAmount += product.price * entry.qty;
    return `
      <div class="flex items-center gap-4 rounded-2xl border border-white/10 bg-zinc-900 p-3">
        <img src="${product.img}" alt="${product.name}" class="h-16 w-16 rounded-xl object-cover" />
        <div class="flex-1">
          <h4 class="text-sm font-bold text-white">${product.name}</h4>
          <p class="text-xs text-amber-400">$${product.price}</p>
        </div>
        <div class="flex items-center gap-2">
          <button onclick="updateQty(${product.id}, -1)" class="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-xs hover:bg-white/10">-</button>
          <span class="w-4 text-center text-xs font-bold">${entry.qty}</span>
          <button onclick="updateQty(${product.id}, 1)" class="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-xs hover:bg-white/10">+</button>
        </div>
      </div>
    `;
  }).join("");

  cartTotal.textContent = `$${totalAmount.toFixed(2)}`;
}

window.addToBag = function(id) {
  const existing = bag.find(item => item.id === id);
  if (existing) existing.qty++;
  else bag.push({ id, qty: 1 });
  renderBag();
  triggerToast("Item added to your luxury bag");
};

window.updateQty = function(id, delta) {
  const idx = bag.findIndex(item => item.id === id);
  if (idx > -1) {
    bag[idx].qty += delta;
    if (bag[idx].qty <= 0) bag.splice(idx, 1);
    renderBag();
  }
};

window.openQuickView = function(id) {
  const item = CATALOG.find(p => p.id === id);
  modalBody.innerHTML = `
    <img src="${item.img}" alt="${item.name}" class="h-72 w-full object-cover md:h-full" />
    <div class="flex flex-col justify-between p-6 sm:p-8">
      <div>
        <span class="text-xs font-bold uppercase tracking-widest text-amber-400">${item.category}</span>
        <h3 class="font-serif-luxury mt-2 text-2xl font-bold text-white">${item.name}</h3>
        <p class="mt-3 text-2xl font-bold text-amber-400">$${item.price}</p>
        <p class="mt-4 text-sm leading-relaxed text-zinc-400">${item.desc}</p>
      </div>
      <button onclick="addToBag(${item.id}); quickModal.classList.add('hidden')" class="mt-6 w-full rounded-full bg-amber-500 py-3 text-sm font-bold text-zinc-950 transition hover:bg-amber-400">
        Add to Shopping Bag
      </button>
    </div>
  `;
  quickModal.classList.remove("hidden");
  quickModal.classList.add("flex");
};

// Event Listeners
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    currentFilter = btn.getAttribute("data-filter");
    document.querySelectorAll(".filter-btn").forEach(b => {
      b.classList.remove("bg-amber-500", "text-zinc-950", "font-bold");
      b.classList.add("border", "border-white/15", "bg-zinc-900", "text-zinc-300");
    });
    btn.classList.add("bg-amber-500", "text-zinc-950", "font-bold");
    btn.classList.remove("border", "border-white/15", "bg-zinc-900", "text-zinc-300");
    renderCatalog();
  });
});

document.getElementById("openCartBtn").addEventListener("click", () => {
  cartOverlay.classList.remove("hidden");
  cartOverlay.classList.add("flex");
});

document.getElementById("closeCartBtn").addEventListener("click", () => {
  cartOverlay.classList.add("hidden");
  cartOverlay.classList.remove("flex");
});

document.getElementById("closeModalBtn").addEventListener("click", () => {
  quickModal.classList.add("hidden");
  quickModal.classList.remove("flex");
});

document.getElementById("checkoutAction").addEventListener("click", () => {
  bag = [];
  renderBag();
  cartOverlay.classList.add("hidden");
  cartOverlay.classList.remove("flex");
  triggerToast("Sample luxury order confirmed!");
});

// Initialize
renderCatalog();
renderBag();