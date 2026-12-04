<<<<<<< HEAD
const collections = [
  { brand: "Chanel", products: [["Classic Flap Bag", 380], ["Chanel 19 Bag", 360], ["Chanel 22 Bag", 340], ["Boy Chanel", 330], ["Deauville Tote", 320]] },
  { brand: "Prada", products: [["Prada Galleria", 295], ["Prada Cleo", 240], ["Prada Re-Edition 2005 / 2000", 210], ["Prada Arqué", 230], ["Natural Crochet Tote", 220]] },
  { brand: "Coach", products: [["Tabby Shoulder Bag", 185], ["Brooklyn Shoulder Bag", 195], ["Rogue Tote", 210], ["Teri Shoulder Bag", 155], ["Nolita Wristlet", 120]] },
  { brand: "YSL (Saint Laurent)", products: [["Loulou", 320], ["Kate", 295], ["Sac de Jour", 350], ["Sunset", 280], ["Niki", 310]] },
  { brand: "Gucci", products: [["GG Marmont", 285], ["Jackie 1961", 310], ["Dionysus", 295], ["Horsebit 1955", 305], ["Gucci Diana", 340]] },
  { brand: "Louis Vuitton", products: [["Neverfull", 260], ["Speedy", 250], ["Pochette Accessoires", 165], ["Alma", 270], ["NéoNoé", 255]] },
  { brand: "Hermès", products: [["Birkin Bag", 480], ["Kelly Bag", 460], ["Constance Bag", 390], ["Picotin Lock", 295], ["Evelyne Bag", 270]] },
  { brand: "Celine", products: [["Celine Triomphe", 310], ["Celine Luggage Bag", 340], ["Celine Classic Box Bag", 295], ["Celine Ava Bag", 240], ["Celine Belt Bag", 285]] },
  { brand: "Bvlgari", products: [["Serpenti Forever Crossbody", 320], ["Serpenti Cabochon", 310], ["Serpenti Viper", 340], ["Serpenti Day-to-Night", 295], ["Serpenti Forever Mini Top Handle", 260]] },
  { brand: "Dior", products: [["Lady Dior", 370], ["Dior Book Tote", 340], ["Dior Saddle Bag", 295], ["30 Montaigne Bag", 285], ["Dior Bobby Bag", 260]] },
];

<<<<<<< HEAD
const categoryLabels = ["Bag", "Jewelry", "Shades", "Clothing"];
=======
const categoryLabels = ["Bag", "Jewelry", "Shades"];
>>>>>>> b8d96c05bb012c510e0e46c7807e52d49e0764d3

const bagImageFiles = [
  "PHOTO-2026-11-11-11-44-19.jpg",
  ...Array.from({ length: 11 }, (_, index) =>
    `PHOTO-2026-11-11-11-44-20${index ? `_${index}` : ""}.jpg`,
  ),
  ...Array.from({ length: 22 }, (_, index) =>
    `PHOTO-2026-11-11-11-44-21${index ? `_${index}` : ""}.jpg`,
  ),
];

const bagProducts = bagImageFiles.map((filename, index) => ({
  id: `bags-bottega-${index + 1}`,
  brand: "Bottega Veneta",
  name: `Bottega Veneta Bag ${String(index + 1).padStart(2, "0")}`,
  price: estimateAccessoryPrice("Bottega Veneta"),
  category: "Bag",
  image: `image/Bags/${filename}`,
  estimatedPrice: true,
}));

const shadeBrandFiles = [
  { brand: "Bottega Veneta", prefix: "botteca", files: Array.from({ length: 4 }, (_, index) => index + 1) },
  { brand: "Burberry", prefix: "burberry", files: Array.from({ length: 4 }, (_, index) => index + 1) },
  { brand: "Bvlgari", prefix: "bvlgari", files: Array.from({ length: 21 }, (_, index) => index + 1).filter((number) => number !== 15) },
  { brand: "Cartier", prefix: "cartier", files: Array.from({ length: 7 }, (_, index) => index + 1) },
  { brand: "Chanel", prefix: "chanel", files: Array.from({ length: 31 }, (_, index) => index + 1) },
  { brand: "Dior", prefix: "dior", files: Array.from({ length: 12 }, (_, index) => index + 1) },
  { brand: "Gucci", prefix: "gucci", files: Array.from({ length: 8 }, (_, index) => index + 1) },
  { brand: "Loewe", prefix: "loewe", files: Array.from({ length: 4 }, (_, index) => index + 1) },
  { brand: "Prada", prefix: "prada", files: Array.from({ length: 10 }, (_, index) => index + 1) },
  { brand: "YSL (Saint Laurent)", prefix: "ysl", files: Array.from({ length: 5 }, (_, index) => index + 1) },
];

const jewelryBrandFiles = [
  { brand: "David Yurman", prefix: "yurman", files: Array.from({ length: 66 }, (_, index) => index + 1) },
];

const unknownJewelryFiles = [
  "01f7ba33-2187-4903-a556-3a7686a57b74.JPG",
  "2aa7d5ce-ae00-42c5-b419-9e4e6016d70b.JPG",
  "02e70264-8683-43c7-99d3-49d0daa5e92c.JPG",
  "4aa7fdc9-5973-4bd4-b682-300ebcb40b13.JPG",
  "5df40f3e-0d5d-4e15-964a-0aa309363c50.JPG",
  "8feafe41-a4a2-417c-a105-8027808e34df.JPG",
  "9e8b9f6a-2407-4d90-a158-fc2a012e326a.JPG",
  "9e227dc5-dfad-4cd2-910d-9d8ed23b328b.JPG",
  "11bd4e52-236d-4f10-980a-a85db168a7ef.JPG",
  "272bf0a9-78fb-4840-a7ab-cd25339d52b9.JPG",
  "277f6b03-c1d2-4e0b-a728-46f8dc40e58b.JPG",
  "619ac635-c124-4f9c-8352-d26e3b4e50d8.JPG",
  "647dfff6-2374-481f-aea6-abd38599d182.JPG",
  "744a8c5b-fc78-4b6f-a49c-c5c859e630ad.JPG",
  "14601b39-4659-400f-a868-f8a64ba900fc.JPG",
  "6282329e-9cff-445a-8349-4ad2ac8201d5.JPG",
  "56991060-6255-445f-a24f-c2615c223267.JPG",
  "78660506-700e-4320-800d-790b7b52ae40.JPG",
  "a79c10ad-49a7-4580-b725-650ad241c442.JPG",
  "ac35bf59-ec70-49e6-b708-bae124aa7f7c.JPG",
  "b4ecd05f-e6cc-45ad-827d-4c6b1d93e80d.JPG",
  "b53b06b9-b6c9-4c62-9403-2e7f72aa08dd.JPG",
  "bfe94e44-b879-4df8-8984-81f79924ede8.JPG",
  "c2cc003e-61ea-4443-aec3-f95a972517c5.JPG",
  "cbef6153-aee3-457a-805c-0405f9b4f4ec.JPG",
  "cc49e3d0-1913-474d-a709-9808edc0af28.JPG",
  "cc9218a5-dfb7-4b5b-a6b4-027393261d97.JPG",
  "cf4812e9-649d-4e2a-9611-f3787f96f41f.JPG",
  "d48f6637-40f4-4ad4-b0b3-c43d7f3b47f1.JPG",
  "dcedc07c-cad1-4832-b607-6fcc35c53dad.JPG",
  "efbd6603-0fbf-4351-98eb-65e5c32e2da3.JPG",
  "f5c98b47-f763-465c-8f4b-10e8b9fa701e.JPG",
  "fde2755b-d826-42f3-9492-34110cbb76fb.JPG",
  "fdffc01c-3541-4aae-b759-f3a876c67f7d.JPG",
  ...[
    ["12-32-51", 2],
    ["12-32-52", 4],
    ["12-32-53", 3],
    ["12-33-57", 0],
    ["12-33-58", 11],
  ].flatMap(([time, lastIndex]) =>
    Array.from({ length: lastIndex + 1 }, (_, index) =>
      `PHOTO-2026-11-11-${time}${index ? `_${index}` : ""}.jpg`,
    ),
  ),
];

const unknownShadeFiles = [
  "2d22d39a-cf4a-4e1e-8054-c389bb983711.JPG",
  "bf5318eb-a825-4fb4-81a7-e9d076843c9d.JPG",
];

const clothingFiles = [
  "PHOTO-2026-11-11-09-39-06.jpg",
  "PHOTO-2026-11-11-09-41-54.jpg",
];

function estimateAccessoryPrice(brand) {
  const sourceCollection = collections.find((collection) => collection.brand === brand);
  const sourcePrice = sourceCollection
    ? sourceCollection.products.reduce((sum, [, price]) => sum + price, 0) / sourceCollection.products.length
    : brand === "Cartier" ? 320 : 180;
  return Math.round(sourcePrice * 0.65 / 10) * 10;
}

const jewelryProducts = jewelryBrandFiles.flatMap(({ brand, prefix, files }) =>
  files.map((number) => ({
    id: `jewelry-${prefix}-${number}`,
    brand,
    name: `${brand} Jewelry ${String(number).padStart(2, "0")}`,
    price: estimateAccessoryPrice(brand),
    category: "Jewelry",
    image: `image/Jewelry/${prefix === "yurman" ? "david yurman" : prefix}/${prefix}${number}.JPG`,
    estimatedPrice: true,
  })),
).concat(unknownJewelryFiles.map((filename, index) => ({
  id: `jewelry-unidentified-${index + 1}`,
  brand: "Unidentified",
  name: `Designer Jewelry ${String(index + 1).padStart(2, "0")}`,
  price: estimateAccessoryPrice("Unidentified"),
  category: "Jewelry",
  image: `image/Jewelry/unknown/${filename}`,
  estimatedPrice: true,
})));

const shadeProducts = shadeBrandFiles.flatMap(({ brand, prefix, files }) =>
  files.map((number) => ({
    id: `shades-${prefix}-${number}`,
    brand,
    name: `${brand} Sunglasses ${String(number).padStart(2, "0")}`,
    price: estimateAccessoryPrice(brand),
    category: "Shades",
    image: `image/Shades/${prefix}/${prefix}${number}.JPG`,
    estimatedPrice: true,
  })),
).concat(unknownShadeFiles.map((filename, index) => ({
  id: `shades-unidentified-${index + 1}`,
  brand: "Unidentified",
  name: `Designer Sunglasses ${String(index + 1).padStart(2, "0")}`,
  price: estimateAccessoryPrice("Unidentified"),
  category: "Shades",
  image: `image/unknown/${filename}`,
  estimatedPrice: true,
})));

const clothingProducts = clothingFiles.map((filename, index) => ({
  id: `clothing-look-${index + 1}`,
  brand: "AlluringLuxury Edit",
  name: `Clothing Look ${String(index + 1).padStart(2, "0")}`,
  price: 180,
  category: "Clothing",
  image: `image/Clothing/${filename}`,
  estimatedPrice: true,
}));

const products = [...bagProducts, ...jewelryProducts, ...shadeProducts, ...clothingProducts];

const formatPrice = (price) => `$${price.toLocaleString("en-US")}`;
const formatProductPrice = (product, amount = product.price) =>
  `${formatPrice(amount)}${product.estimatedPrice ? " est." : ""}`;
const formatProductPriceDisplay = (product, amount = product.price) =>
  `${formatPrice(amount)}${product.estimatedPrice ? ' <small>est.</small>' : ""}`;
const bagIllustration = `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M22 37h56l-4 49H26l-4-49Z"/><path d="M36 40v-8a14 14 0 0 1 28 0v8"/></svg>`;

const productGrid = document.querySelector("#product-grid");
const typeFilterContainer = document.querySelector("#type-filters");
const filterContainer = document.querySelector("#brand-filters");
const searchInput = document.querySelector("#search-input");
const sortSelect = document.querySelector("#sort-select");
const resultCount = document.querySelector("#result-count");
const emptyState = document.querySelector("#empty-state");
const drawer = document.querySelector("#bag-drawer");
const backdrop = document.querySelector("#drawer-backdrop");
const drawerItems = document.querySelector("#drawer-items");
const drawerEmpty = document.querySelector("#drawer-empty");
const drawerFooter = document.querySelector("#drawer-footer");
const openBagButton = document.querySelector("#open-bag");
const closeBagButton = document.querySelector("#close-bag");
const toast = document.querySelector("#toast");
const orderSummary = document.querySelector("#order-summary");

let activeBrand = "All";
let activeCategory = "All";
let bag = new Map();
let toastTimer;
let lastFocusedElement;

function renderFilters() {
  const brands = ["All", ...new Set(products.map(({ brand }) => brand))];
  const types = ["All", ...categoryLabels];

  filterContainer.innerHTML = brands.map((brand) => {
    const active = activeBrand === brand;
    return `<button class="filter-chip${active ? " active" : ""}" type="button" data-brand="${brand}" aria-pressed="${active}">${brand}</button>`;
  }).join("");

  typeFilterContainer.innerHTML = types.map((type) => {
    const active = activeCategory === type;
    return `<button class="filter-chip${active ? " active" : ""}" type="button" data-category="${type}" aria-pressed="${active}">${type}</button>`;
  }).join("");
}

function getVisibleProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const visible = products.filter((product) => {
    const matchesBrand = activeBrand === "All" || product.brand === activeBrand;
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = `${product.name} ${product.brand}`.toLocaleLowerCase().includes(query);
    return matchesBrand && matchesCategory && matchesSearch;
  });

  switch (sortSelect.value) {
    case "az":
      visible.sort((a, b) => a.name.localeCompare(b.name));
      break;
  }

  return visible;
}

function renderProducts() {
  const visible = getVisibleProducts();
  resultCount.textContent = `Showing ${visible.length} ${visible.length === 1 ? "style" : "styles"}`;
  emptyState.hidden = visible.length > 0;
  productGrid.hidden = visible.length === 0;
  productGrid.innerHTML = visible.map((product) => {
    const artwork = product.image
      ? `<img class="product-image" src="${product.image}" alt="${product.brand} ${product.name}" loading="lazy">`
      : `<div class="product-image-placeholder" aria-hidden="true">${bagIllustration}</div>`;
    const productNote = product.estimatedPrice ? `Estimated price · ${product.category}` : `From the ${product.category.toLowerCase()} edit`;
    return `<article class="product-card">
      <div class="product-art">
        ${artwork}
        <button class="product-heart" type="button" data-favorite="${product.id}" aria-label="Save ${product.name} to your wishlist" aria-pressed="false">♡</button>
      </div>
      <div class="product-info">
        <p class="product-brand">${product.brand}</p>
        <div class="product-name-row"><h3 class="product-name">${product.name}</h3><span class="product-price">${formatProductPriceDisplay(product)}</span></div>
        <div class="product-meta"><span class="product-note">${productNote}</span><button class="add-button" type="button" data-add="${product.id}">ADD TO BAG</button></div>
      </div>
    </article>`;
  }).join("");
}

function updateBag() {
  const items = [...bag.entries()]
    .map(([id, quantity]) => ({ product: products.find((item) => item.id === id), quantity }))
    .filter(({ product }) => product);
  const count = items.reduce((total, item) => total + item.quantity, 0);

  document.querySelector("#bag-count").textContent = count;
  document.querySelector("#drawer-count").textContent = `(${count})`;
  const subtotal = items.reduce((total, { product, quantity }) => total + product.price * quantity, 0);
  const includesEstimate = items.some(({ product }) => product.estimatedPrice);
  document.querySelector("#subtotal").textContent = `${formatPrice(subtotal)}${includesEstimate ? " est." : ""}`;
  drawerEmpty.hidden = items.length > 0;
  drawerFooter.hidden = items.length === 0;
  drawerItems.innerHTML = items.map(({ product, quantity }) => {
    const artwork = product.image
      ? `<img src="${product.image}" alt="${product.name}" loading="lazy">`
      : `<span aria-hidden="true">${bagIllustration}</span>`;
    return `<article class="drawer-item">
      <div class="drawer-item-swatch">${artwork}</div>
      <div>
        <p class="drawer-item-brand">${product.brand}</p>
        <h3 class="drawer-item-name">${product.name}</h3>
        <div class="drawer-item-controls">
          <button class="quantity-button" type="button" data-quantity="${product.id}" data-change="-1" aria-label="Remove one ${product.name}">−</button>
          <span>${quantity} × ${formatProductPrice(product)}</span>
          <button class="quantity-button" type="button" data-quantity="${product.id}" data-change="1" aria-label="Add one ${product.name}">+</button>
        </div>
      </div>
      <div>
        <strong>${formatProductPrice(product, product.price * quantity)}</strong><br>
        <button class="remove-item" type="button" data-remove="${product.id}">Remove</button>
      </div>
    </article>`;
  }).join("");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function openBag() {
  lastFocusedElement = document.activeElement;
  backdrop.hidden = false;
  drawer.inert = false;
  drawer.setAttribute("aria-hidden", "false");
  openBagButton.setAttribute("aria-expanded", "true");
  document.body.classList.add("drawer-visible");
  requestAnimationFrame(() => drawer.classList.add("is-open"));
  closeBagButton.focus();
}

function closeBag() {
  drawer.classList.remove("is-open");
  drawer.inert = true;
  drawer.setAttribute("aria-hidden", "true");
  openBagButton.setAttribute("aria-expanded", "false");
  document.body.classList.remove("drawer-visible");
  window.setTimeout(() => {
    backdrop.hidden = true;
  }, 300);
  if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
}

filterContainer.addEventListener("click", (event) => {
  const button = event.target.closest("[data-brand]");
  if (!button) return;
  activeBrand = button.dataset.brand;
  renderFilters();
  renderProducts();
});

typeFilterContainer.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderFilters();
  renderProducts();
});

searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);

document.querySelector("#header-search").addEventListener("click", () => {
  document.querySelector("#collection").scrollIntoView({ behavior: "smooth" });
  searchInput.focus({ preventScroll: true });
});

document.addEventListener("click", (event) => {
  const categoryLink = event.target.closest("[data-shop-category]");
  if (!categoryLink) return;
  activeCategory = categoryLink.dataset.shopCategory;
  activeBrand = "All";
  renderFilters();
  renderProducts();
});

document.querySelector("#reset-filters").addEventListener("click", () => {
  activeBrand = "All";
  activeCategory = "All";
  searchInput.value = "";
  sortSelect.value = "featured";
  renderFilters();
  renderProducts();
});

document.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  if (addButton) {
    const product = products.find((item) => item.id === addButton.dataset.add);
    if (!product) return;
    bag.set(product.id, (bag.get(product.id) ?? 0) + 1);
    updateBag();
    showToast(`${product.name} added to your bag.`);
    return;
  }

  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) {
    const isSaved = favoriteButton.getAttribute("aria-pressed") !== "true";
    favoriteButton.setAttribute("aria-pressed", String(isSaved));
    favoriteButton.textContent = isSaved ? "♥" : "♡";
    const name = products.find((item) => item.id === favoriteButton.dataset.favorite)?.name ?? "style";
    favoriteButton.setAttribute("aria-label", `${isSaved ? "Remove" : "Save"} ${name} ${isSaved ? "from" : "to"} your wishlist`);
    showToast(isSaved ? "Saved to your wishlist." : "Removed from your wishlist.");
  }
});

drawerItems.addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");

  if (removeButton) {
    bag.delete(removeButton.dataset.remove);
    updateBag();
    return;
  }

  if (quantityButton) {
    const id = quantityButton.dataset.quantity;
    const nextQuantity = (bag.get(id) ?? 0) + Number(quantityButton.dataset.change);
    if (nextQuantity <= 0) bag.delete(id);
    else bag.set(id, nextQuantity);
    updateBag();
  }
});

openBagButton.addEventListener("click", openBag);
closeBagButton.addEventListener("click", closeBag);
backdrop.addEventListener("click", closeBag);
document.querySelector("#continue-shopping").addEventListener("click", () => {
  closeBag();
  document.querySelector("#collection").scrollIntoView({ behavior: "smooth" });
});
document.querySelector("#clear-bag").addEventListener("click", () => {
  bag.clear();
  updateBag();
  showToast("Your bag is clear.");
});
document.querySelector("#copy-order").addEventListener("click", async () => {
  const items = [...bag.entries()].map(([id, quantity]) => {
    const product = products.find((item) => item.id === id);
    return product ? `${quantity} × ${product.brand} — ${product.name} — ${formatProductPrice(product, product.price * quantity)}` : null;
  }).filter(Boolean);
  const total = [...bag.entries()].reduce((sum, [id, quantity]) => {
    const product = products.find((item) => item.id === id);
    return sum + (product ? product.price * quantity : 0);
  }, 0);
  const hasEstimates = [...bag.keys()].some((id) => products.find((product) => product.id === id)?.estimatedPrice);
  const summary = `AlluringLuxury order\n${items.join("\n")}\nTotal: ${formatPrice(total)}${hasEstimates ? " est." : ""}`;
  orderSummary.value = summary;

  try {
    await navigator.clipboard.writeText(summary);
    orderSummary.hidden = true;
    showToast("Order details copied. Paste them into a message to complete your inquiry.");
  } catch (error) {
    console.error("Could not copy order details to clipboard.", error);
    orderSummary.hidden = false;
    orderSummary.focus();
    orderSummary.select();
    showToast("Clipboard access is unavailable. Order details are selected below for manual copying.");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && drawer.classList.contains("is-open")) closeBag();
});

function renderFeatured() {
  const featuredStrip = document.querySelector("#featured-strip");
  if (!featuredStrip) return;
  const picks = [
    ...bagProducts.slice(0, 3),
    ...jewelryProducts.slice(0, 3),
    ...shadeProducts.slice(0, 4),
<<<<<<< HEAD
    ...clothingProducts,
=======
>>>>>>> b8d96c05bb012c510e0e46c7807e52d49e0764d3
  ];
  featuredStrip.innerHTML = picks.map((product) => {
    const artwork = product.image
      ? `<img src="${product.image}" alt="${product.brand} ${product.name}" loading="lazy">`
      : `<div class="product-image-placeholder" aria-hidden="true">${bagIllustration}</div>`;
    return `<article class="featured-card">
      <div class="feature-art">${artwork}</div>
      <div class="featured-info">
        <p class="featured-brand">${product.brand}</p>
        <h3 class="featured-name">${product.name}</h3>
        <p class="featured-price">${formatProductPriceDisplay(product)}</p>
        <button class="featured-cta add-button" type="button" data-add="${product.id}">SHOP NOW</button>
      </div>
    </article>`;
  }).join("");
}

renderFilters();
renderProducts();
renderFeatured();
updateBag();

function setupClerkAuth() {
  const signInButton = document.querySelector("#sign-in-button");
  const userButtonMount = document.querySelector("#user-button");
  if (!signInButton || !userButtonMount) return;

  const showConfigMessage = () => {
    showToast("Sign-in unavailable. Set a valid Clerk publishable key in index.html.");
  };

  const renderAuthState = (clerk) => {
    if (clerk.user) {
      signInButton.hidden = true;
      userButtonMount.innerHTML = "";
      clerk.mountUserButton(userButtonMount);
    } else {
      signInButton.hidden = false;
      userButtonMount.innerHTML = "";
    }
  };

  const initialize = async () => {
    const clerk = window.Clerk;
    if (!clerk) {
      signInButton.onclick = showConfigMessage;
      return;
    }

    try {
      await clerk.load();
      renderAuthState(clerk);
      signInButton.onclick = () => clerk.openSignIn();
      clerk.addListener(({ user }) => {
        if (user) {
          signInButton.hidden = true;
          if (!userButtonMount.hasChildNodes()) clerk.mountUserButton(userButtonMount);
        } else {
          signInButton.hidden = false;
          userButtonMount.innerHTML = "";
        }
      });
    } catch (error) {
      console.error("Clerk failed to initialize.", error);
      signInButton.hidden = false;
      signInButton.onclick = showConfigMessage;
    }
  };

  signInButton.onclick = () => {
    if (window.Clerk) {
      initialize();
      return;
    }
    showToast("Sign-in is loading. If this persists, set your Clerk publishable key in index.html.");
  };

  if (window.Clerk) {
    initialize();
    return;
  }

  window.addEventListener("load", initialize);
}

setupClerkAuth();
<<<<<<< HEAD
=======
=======
const collections = [
  { brand: "Chanel", products: [["Classic Flap Bag", 380], ["Chanel 19 Bag", 360], ["Chanel 22 Bag", 340], ["Boy Chanel", 330], ["Deauville Tote", 320]] },
  { brand: "Prada", products: [["Prada Galleria", 295], ["Prada Cleo", 240], ["Prada Re-Edition 2005 / 2000", 210], ["Prada Arqué", 230], ["Natural Crochet Tote", 220]] },
  { brand: "Coach", products: [["Tabby Shoulder Bag", 185], ["Brooklyn Shoulder Bag", 195], ["Rogue Tote", 210], ["Teri Shoulder Bag", 155], ["Nolita Wristlet", 120]] },
  { brand: "YSL (Saint Laurent)", products: [["Loulou", 320], ["Kate", 295], ["Sac de Jour", 350], ["Sunset", 280], ["Niki", 310]] },
  { brand: "Gucci", products: [["GG Marmont", 285], ["Jackie 1961", 310], ["Dionysus", 295], ["Horsebit 1955", 305], ["Gucci Diana", 340]] },
  { brand: "Louis Vuitton", products: [["Neverfull", 260], ["Speedy", 250], ["Pochette Accessoires", 165], ["Alma", 270], ["NéoNoé", 255]] },
  { brand: "Hermès", products: [["Birkin Bag", 480], ["Kelly Bag", 460], ["Constance Bag", 390], ["Picotin Lock", 295], ["Evelyne Bag", 270]] },
  { brand: "Celine", products: [["Celine Triomphe", 310], ["Celine Luggage Bag", 340], ["Celine Classic Box Bag", 295], ["Celine Ava Bag", 240], ["Celine Belt Bag", 285]] },
  { brand: "Bvlgari", products: [["Serpenti Forever Crossbody", 320], ["Serpenti Cabochon", 310], ["Serpenti Viper", 340], ["Serpenti Day-to-Night", 295], ["Serpenti Forever Mini Top Handle", 260]] },
  { brand: "Dior", products: [["Lady Dior", 370], ["Dior Book Tote", 340], ["Dior Saddle Bag", 295], ["30 Montaigne Bag", 285], ["Dior Bobby Bag", 260]] },
];

const categoryLabels = ["Bag", "Jewelry", "Shades"];

const bagProducts = collections.flatMap(({ brand, products: brandProducts }) =>
  brandProducts.map(([name, price], index) => ({
    id: `${brand.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${index + 1}`,
    brand,
    name,
    price,
    category: "Bag",
    image: null,
    estimatedPrice: false,
  })),
);

const shadeBrandFiles = [
  { brand: "Bottega Veneta", prefix: "botteca", files: Array.from({ length: 4 }, (_, index) => index + 1) },
  { brand: "Burberry", prefix: "burberry", files: Array.from({ length: 4 }, (_, index) => index + 1) },
  { brand: "Bvlgari", prefix: "bvlgari", files: Array.from({ length: 21 }, (_, index) => index + 1).filter((number) => number !== 15) },
  { brand: "Cartier", prefix: "cartier", files: Array.from({ length: 7 }, (_, index) => index + 1) },
  { brand: "Chanel", prefix: "chanel", files: Array.from({ length: 31 }, (_, index) => index + 1) },
  { brand: "Dior", prefix: "dior", files: Array.from({ length: 12 }, (_, index) => index + 1) },
  { brand: "Gucci", prefix: "gucci", files: Array.from({ length: 8 }, (_, index) => index + 1) },
  { brand: "Loewe", prefix: "loewe", files: Array.from({ length: 4 }, (_, index) => index + 1) },
  { brand: "Prada", prefix: "prada", files: Array.from({ length: 10 }, (_, index) => index + 1) },
  { brand: "YSL (Saint Laurent)", prefix: "ysl", files: Array.from({ length: 5 }, (_, index) => index + 1) },
];

const jewelryBrandFiles = [
  { brand: "David Yurman", prefix: "yurman", files: Array.from({ length: 66 }, (_, index) => index + 1) },
];

const unknownJewelryFiles = [
  "01f7ba33-2187-4903-a556-3a7686a57b74.JPG",
  "2aa7d5ce-ae00-42c5-b419-9e4e6016d70b.JPG",
  "02e70264-8683-43c7-99d3-49d0daa5e92c.JPG",
  "4aa7fdc9-5973-4bd4-b682-300ebcb40b13.JPG",
  "5df40f3e-0d5d-4e15-964a-0aa309363c50.JPG",
  "8feafe41-a4a2-417c-a105-8027808e34df.JPG",
  "9e8b9f6a-2407-4d90-a158-fc2a012e326a.JPG",
  "9e227dc5-dfad-4cd2-910d-9d8ed23b328b.JPG",
  "11bd4e52-236d-4f10-980a-a85db168a7ef.JPG",
  "272bf0a9-78fb-4840-a7ab-cd25339d52b9.JPG",
  "277f6b03-c1d2-4e0b-a728-46f8dc40e58b.JPG",
  "619ac635-c124-4f9c-8352-d26e3b4e50d8.JPG",
  "647dfff6-2374-481f-aea6-abd38599d182.JPG",
  "744a8c5b-fc78-4b6f-a49c-c5c859e630ad.JPG",
  "14601b39-4659-400f-a868-f8a64ba900fc.JPG",
  "6282329e-9cff-445a-8349-4ad2ac8201d5.JPG",
  "56991060-6255-445f-a24f-c2615c223267.JPG",
  "78660506-700e-4320-800d-790b7b52ae40.JPG",
  "a79c10ad-49a7-4580-b725-650ad241c442.JPG",
  "ac35bf59-ec70-49e6-b708-bae124aa7f7c.JPG",
  "b4ecd05f-e6cc-45ad-827d-4c6b1d93e80d.JPG",
  "b53b06b9-b6c9-4c62-9403-2e7f72aa08dd.JPG",
  "bfe94e44-b879-4df8-8984-81f79924ede8.JPG",
  "c2cc003e-61ea-4443-aec3-f95a972517c5.JPG",
  "cbef6153-aee3-457a-805c-0405f9b4f4ec.JPG",
  "cc49e3d0-1913-474d-a709-9808edc0af28.JPG",
  "cc9218a5-dfb7-4b5b-a6b4-027393261d97.JPG",
  "cf4812e9-649d-4e2a-9611-f3787f96f41f.JPG",
  "d48f6637-40f4-4ad4-b0b3-c43d7f3b47f1.JPG",
  "dcedc07c-cad1-4832-b607-6fcc35c53dad.JPG",
  "efbd6603-0fbf-4351-98eb-65e5c32e2da3.JPG",
  "f5c98b47-f763-465c-8f4b-10e8b9fa701e.JPG",
  "fde2755b-d826-42f3-9492-34110cbb76fb.JPG",
  "fdffc01c-3541-4aae-b759-f3a876c67f7d.JPG",
];

const unknownShadeFiles = [
  "2d22d39a-cf4a-4e1e-8054-c389bb983711.JPG",
  "bf5318eb-a825-4fb4-81a7-e9d076843c9d.JPG",
];

function estimateAccessoryPrice(brand) {
  const sourceCollection = collections.find((collection) => collection.brand === brand);
  const sourcePrice = sourceCollection
    ? sourceCollection.products.reduce((sum, [, price]) => sum + price, 0) / sourceCollection.products.length
    : brand === "Cartier" ? 320 : 180;
  return Math.round(sourcePrice * 0.65 / 10) * 10;
}

const jewelryProducts = jewelryBrandFiles.flatMap(({ brand, prefix, files }) =>
  files.map((number) => ({
    id: `jewelry-${prefix}-${number}`,
    brand,
    name: `${brand} Jewelry ${String(number).padStart(2, "0")}`,
    price: estimateAccessoryPrice(brand),
    category: "Jewelry",
    image: `image/Jewelry/${prefix === "yurman" ? "david yurman" : prefix}/${prefix}${number}.JPG`,
    estimatedPrice: true,
  })),
).concat(unknownJewelryFiles.map((filename, index) => ({
  id: `jewelry-unidentified-${index + 1}`,
  brand: "Unidentified",
  name: `Designer Jewelry ${String(index + 1).padStart(2, "0")}`,
  price: estimateAccessoryPrice("Unidentified"),
  category: "Jewelry",
  image: `image/Jewelry/unknown/${filename}`,
  estimatedPrice: true,
})));

const shadeProducts = shadeBrandFiles.flatMap(({ brand, prefix, files }) =>
  files.map((number) => ({
    id: `shades-${prefix}-${number}`,
    brand,
    name: `${brand} Sunglasses ${String(number).padStart(2, "0")}`,
    price: estimateAccessoryPrice(brand),
    category: "Shades",
    image: `image/Shades/${prefix}/${prefix}${number}.JPG`,
    estimatedPrice: true,
  })),
).concat(unknownShadeFiles.map((filename, index) => ({
  id: `shades-unidentified-${index + 1}`,
  brand: "Unidentified",
  name: `Designer Sunglasses ${String(index + 1).padStart(2, "0")}`,
  price: estimateAccessoryPrice("Unidentified"),
  category: "Shades",
  image: `image/unknown/${filename}`,
  estimatedPrice: true,
})));

const products = [...bagProducts, ...jewelryProducts, ...shadeProducts];

const formatPrice = (price) => `$${price.toLocaleString("en-US")}`;
const formatProductPrice = (product, amount = product.price) =>
  `${formatPrice(amount)}${product.estimatedPrice ? " est." : ""}`;
const formatProductPriceDisplay = (product, amount = product.price) =>
  `${formatPrice(amount)}${product.estimatedPrice ? ' <small>est.</small>' : ""}`;
const bagIllustration = `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M22 37h56l-4 49H26l-4-49Z"/><path d="M36 40v-8a14 14 0 0 1 28 0v8"/></svg>`;

const productGrid = document.querySelector("#product-grid");
const typeFilterContainer = document.querySelector("#type-filters");
const filterContainer = document.querySelector("#brand-filters");
const searchInput = document.querySelector("#search-input");
const sortSelect = document.querySelector("#sort-select");
const resultCount = document.querySelector("#result-count");
const emptyState = document.querySelector("#empty-state");
const drawer = document.querySelector("#bag-drawer");
const backdrop = document.querySelector("#drawer-backdrop");
const drawerItems = document.querySelector("#drawer-items");
const drawerEmpty = document.querySelector("#drawer-empty");
const drawerFooter = document.querySelector("#drawer-footer");
const openBagButton = document.querySelector("#open-bag");
const closeBagButton = document.querySelector("#close-bag");
const toast = document.querySelector("#toast");
const orderSummary = document.querySelector("#order-summary");

let activeBrand = "All";
let activeCategory = "All";
let bag = new Map();
let toastTimer;
let lastFocusedElement;

function renderFilters() {
  const brands = ["All", ...new Set(products.map(({ brand }) => brand))];
  const types = ["All", ...categoryLabels];

  filterContainer.innerHTML = brands.map((brand) => {
    const active = activeBrand === brand;
    return `<button class="filter-chip${active ? " active" : ""}" type="button" data-brand="${brand}" aria-pressed="${active}">${brand}</button>`;
  }).join("");

  typeFilterContainer.innerHTML = types.map((type) => {
    const active = activeCategory === type;
    return `<button class="filter-chip${active ? " active" : ""}" type="button" data-category="${type}" aria-pressed="${active}">${type}</button>`;
  }).join("");
}

function getVisibleProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const visible = products.filter((product) => {
    const matchesBrand = activeBrand === "All" || product.brand === activeBrand;
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = `${product.name} ${product.brand}`.toLocaleLowerCase().includes(query);
    return matchesBrand && matchesCategory && matchesSearch;
  });

  switch (sortSelect.value) {
    case "az":
      visible.sort((a, b) => a.name.localeCompare(b.name));
      break;
  }

  return visible;
}

function renderProducts() {
  const visible = getVisibleProducts();
  resultCount.textContent = `Showing ${visible.length} ${visible.length === 1 ? "style" : "styles"}`;
  emptyState.hidden = visible.length > 0;
  productGrid.hidden = visible.length === 0;
  productGrid.innerHTML = visible.map((product) => {
    const artwork = product.image
      ? `<img class="product-image" src="${product.image}" alt="${product.brand} ${product.name}" loading="lazy">`
      : `<div class="product-image-placeholder" aria-hidden="true">${bagIllustration}</div>`;
    const productNote = product.estimatedPrice ? `Estimated price · ${product.category}` : `From the ${product.category.toLowerCase()} edit`;
    return `<article class="product-card">
      <div class="product-art">
        ${artwork}
        <button class="product-heart" type="button" data-favorite="${product.id}" aria-label="Save ${product.name} to your wishlist" aria-pressed="false">♡</button>
      </div>
      <div class="product-info">
        <p class="product-brand">${product.brand}</p>
        <div class="product-name-row"><h3 class="product-name">${product.name}</h3><span class="product-price">${formatProductPriceDisplay(product)}</span></div>
        <div class="product-meta"><span class="product-note">${productNote}</span><button class="add-button" type="button" data-add="${product.id}">ADD TO BAG</button></div>
      </div>
    </article>`;
  }).join("");
}

function updateBag() {
  const items = [...bag.entries()]
    .map(([id, quantity]) => ({ product: products.find((item) => item.id === id), quantity }))
    .filter(({ product }) => product);
  const count = items.reduce((total, item) => total + item.quantity, 0);

  document.querySelector("#bag-count").textContent = count;
  document.querySelector("#drawer-count").textContent = `(${count})`;
  const subtotal = items.reduce((total, { product, quantity }) => total + product.price * quantity, 0);
  const includesEstimate = items.some(({ product }) => product.estimatedPrice);
  document.querySelector("#subtotal").textContent = `${formatPrice(subtotal)}${includesEstimate ? " est." : ""}`;
  drawerEmpty.hidden = items.length > 0;
  drawerFooter.hidden = items.length === 0;
  drawerItems.innerHTML = items.map(({ product, quantity }) => {
    const artwork = product.image
      ? `<img src="${product.image}" alt="${product.name}" loading="lazy">`
      : `<span aria-hidden="true">${bagIllustration}</span>`;
    return `<article class="drawer-item">
      <div class="drawer-item-swatch">${artwork}</div>
      <div>
        <p class="drawer-item-brand">${product.brand}</p>
        <h3 class="drawer-item-name">${product.name}</h3>
        <div class="drawer-item-controls">
          <button class="quantity-button" type="button" data-quantity="${product.id}" data-change="-1" aria-label="Remove one ${product.name}">−</button>
          <span>${quantity} × ${formatProductPrice(product)}</span>
          <button class="quantity-button" type="button" data-quantity="${product.id}" data-change="1" aria-label="Add one ${product.name}">+</button>
        </div>
      </div>
      <div>
        <strong>${formatProductPrice(product, product.price * quantity)}</strong><br>
        <button class="remove-item" type="button" data-remove="${product.id}">Remove</button>
      </div>
    </article>`;
  }).join("");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function openBag() {
  lastFocusedElement = document.activeElement;
  backdrop.hidden = false;
  drawer.inert = false;
  drawer.setAttribute("aria-hidden", "false");
  openBagButton.setAttribute("aria-expanded", "true");
  document.body.classList.add("drawer-visible");
  requestAnimationFrame(() => drawer.classList.add("is-open"));
  closeBagButton.focus();
}

function closeBag() {
  drawer.classList.remove("is-open");
  drawer.inert = true;
  drawer.setAttribute("aria-hidden", "true");
  openBagButton.setAttribute("aria-expanded", "false");
  document.body.classList.remove("drawer-visible");
  window.setTimeout(() => {
    backdrop.hidden = true;
  }, 300);
  if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
}

filterContainer.addEventListener("click", (event) => {
  const button = event.target.closest("[data-brand]");
  if (!button) return;
  activeBrand = button.dataset.brand;
  renderFilters();
  renderProducts();
});

typeFilterContainer.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderFilters();
  renderProducts();
});

searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);

document.querySelector("#header-search").addEventListener("click", () => {
  document.querySelector("#collection").scrollIntoView({ behavior: "smooth" });
  searchInput.focus({ preventScroll: true });
});

document.addEventListener("click", (event) => {
  const categoryLink = event.target.closest("[data-shop-category]");
  if (!categoryLink) return;
  activeCategory = categoryLink.dataset.shopCategory;
  activeBrand = "All";
  renderFilters();
  renderProducts();
});

document.querySelector("#reset-filters").addEventListener("click", () => {
  activeBrand = "All";
  activeCategory = "All";
  searchInput.value = "";
  sortSelect.value = "featured";
  renderFilters();
  renderProducts();
});

document.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  if (addButton) {
    const product = products.find((item) => item.id === addButton.dataset.add);
    if (!product) return;
    bag.set(product.id, (bag.get(product.id) ?? 0) + 1);
    updateBag();
    showToast(`${product.name} added to your bag.`);
    return;
  }

  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) {
    const isSaved = favoriteButton.getAttribute("aria-pressed") !== "true";
    favoriteButton.setAttribute("aria-pressed", String(isSaved));
    favoriteButton.textContent = isSaved ? "♥" : "♡";
    const name = products.find((item) => item.id === favoriteButton.dataset.favorite)?.name ?? "style";
    favoriteButton.setAttribute("aria-label", `${isSaved ? "Remove" : "Save"} ${name} ${isSaved ? "from" : "to"} your wishlist`);
    showToast(isSaved ? "Saved to your wishlist." : "Removed from your wishlist.");
  }
});

drawerItems.addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");

  if (removeButton) {
    bag.delete(removeButton.dataset.remove);
    updateBag();
    return;
  }

  if (quantityButton) {
    const id = quantityButton.dataset.quantity;
    const nextQuantity = (bag.get(id) ?? 0) + Number(quantityButton.dataset.change);
    if (nextQuantity <= 0) bag.delete(id);
    else bag.set(id, nextQuantity);
    updateBag();
  }
});

openBagButton.addEventListener("click", openBag);
closeBagButton.addEventListener("click", closeBag);
backdrop.addEventListener("click", closeBag);
document.querySelector("#continue-shopping").addEventListener("click", () => {
  closeBag();
  document.querySelector("#collection").scrollIntoView({ behavior: "smooth" });
});
document.querySelector("#clear-bag").addEventListener("click", () => {
  bag.clear();
  updateBag();
  showToast("Your bag is clear.");
});
document.querySelector("#copy-order").addEventListener("click", async () => {
  const items = [...bag.entries()].map(([id, quantity]) => {
    const product = products.find((item) => item.id === id);
    return product ? `${quantity} × ${product.brand} — ${product.name} — ${formatProductPrice(product, product.price * quantity)}` : null;
  }).filter(Boolean);
  const total = [...bag.entries()].reduce((sum, [id, quantity]) => {
    const product = products.find((item) => item.id === id);
    return sum + (product ? product.price * quantity : 0);
  }, 0);
  const hasEstimates = [...bag.keys()].some((id) => products.find((product) => product.id === id)?.estimatedPrice);
  const summary = `AlluringLuxury order\n${items.join("\n")}\nTotal: ${formatPrice(total)}${hasEstimates ? " est." : ""}`;
  orderSummary.value = summary;

  try {
    await navigator.clipboard.writeText(summary);
    orderSummary.hidden = true;
    showToast("Order details copied. Paste them into a message to complete your inquiry.");
  } catch (error) {
    console.error("Could not copy order details to clipboard.", error);
    orderSummary.hidden = false;
    orderSummary.focus();
    orderSummary.select();
    showToast("Clipboard access is unavailable. Order details are selected below for manual copying.");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && drawer.classList.contains("is-open")) closeBag();
});

function renderFeatured() {
  const featuredStrip = document.querySelector("#featured-strip");
  if (!featuredStrip) return;
  const picks = [
    ...bagProducts.slice(0, 3),
    ...jewelryProducts.slice(0, 3),
    ...shadeProducts.slice(0, 4),
  ];
  featuredStrip.innerHTML = picks.map((product) => {
    const artwork = product.image
      ? `<img src="${product.image}" alt="${product.brand} ${product.name}" loading="lazy">`
      : `<div class="product-image-placeholder" aria-hidden="true">${bagIllustration}</div>`;
    return `<article class="featured-card">
      <div class="feature-art">${artwork}</div>
      <div class="featured-info">
        <p class="featured-brand">${product.brand}</p>
        <h3 class="featured-name">${product.name}</h3>
        <p class="featured-price">${formatProductPriceDisplay(product)}</p>
        <button class="featured-cta add-button" type="button" data-add="${product.id}">SHOP NOW</button>
      </div>
    </article>`;
  }).join("");
}

renderFilters();
renderProducts();
renderFeatured();
updateBag();

function setupClerkAuth() {
  const signInButton = document.querySelector("#sign-in-button");
  const userButtonMount = document.querySelector("#user-button");
  if (!signInButton || !userButtonMount) return;

  const showConfigMessage = () => {
    showToast("Sign-in unavailable. Set a valid Clerk publishable key in index.html.");
  };

  const renderAuthState = (clerk) => {
    if (clerk.user) {
      signInButton.hidden = true;
      userButtonMount.innerHTML = "";
      clerk.mountUserButton(userButtonMount);
    } else {
      signInButton.hidden = false;
      userButtonMount.innerHTML = "";
    }
  };

  const initialize = async () => {
    const clerk = window.Clerk;
    if (!clerk) {
      signInButton.onclick = showConfigMessage;
      return;
    }

    try {
      await clerk.load();
      renderAuthState(clerk);
      signInButton.onclick = () => clerk.openSignIn();
      clerk.addListener(({ user }) => {
        if (user) {
          signInButton.hidden = true;
          if (!userButtonMount.hasChildNodes()) clerk.mountUserButton(userButtonMount);
        } else {
          signInButton.hidden = false;
          userButtonMount.innerHTML = "";
        }
      });
    } catch (error) {
      console.error("Clerk failed to initialize.", error);
      signInButton.hidden = false;
      signInButton.onclick = showConfigMessage;
    }
  };

  signInButton.onclick = () => {
    if (window.Clerk) {
      initialize();
      return;
    }
    showToast("Sign-in is loading. If this persists, set your Clerk publishable key in index.html.");
  };

  if (window.Clerk) {
    initialize();
    return;
  }

  window.addEventListener("load", initialize);
}

setupClerkAuth();
>>>>>>> ab976c3475130f636ffa3fa29c65674eb33a8903
>>>>>>> b8d96c05bb012c510e0e46c7807e52d49e0764d3
