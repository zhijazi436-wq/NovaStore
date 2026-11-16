const PHOTO_DETAILS = [
  { name: "Alphabet & shape learning board", category: "toys", description: "Colorful letters and shapes for playful early learning." },
  { name: "Children's learning books & activity sets", category: "stationery", description: "Bright books and activities for curious young learners." },
  { name: "Dolls, pretend play & hair accessories", category: "toys", description: "A cheerful mix of dolls, pretend-play toys and little accessories." },
  { name: "Hair clips, pins & party supplies", category: "party", description: "A colorful selection of small accessories and celebration extras." },
  { name: "Necklaces, hair clips & accessories", category: "accessories", description: "Browse the photo for jewelry and everyday accessory finds." },
  { name: "Colorful balls & outdoor play toys", category: "toys", description: "Bright toys for active play and outdoor fun." },
  { name: "Craft, stationery & everyday tools", category: "stationery", description: "A handy mix of school, craft and everyday essentials." },
  { name: "Drinks, sweets & little treats", category: "sweets", description: "A few of the treats and drinks shown in the shop photos." },
  { name: "Pens, notebooks & school essentials", category: "stationery", description: "Useful supplies for school, homework and creative projects." },
  { name: "Chess, UNO & family board games", category: "toys", description: "Classic games to bring everyone together around the table." },
  { name: "Decorative clocks & home essentials", category: "everyday", description: "A look at clocks and useful everyday items in the shop." },
  { name: "Water toys & colorful play balls", category: "toys", description: "Playtime picks for little ones; ask us about the options." },
  { name: "Pendant necklaces", category: "accessories", description: "Decorative pendant necklaces in different styles." },
  { name: "Eyelash tools & stainless-steel clips", category: "accessories", description: "Beauty accessories shown in the product photo." },
  { name: "Colorful modeling dough", category: "toys", description: "A bright assortment for hands-on creative play." },
  { name: "Delicate pendant necklaces", category: "accessories", description: "Take a closer look at the necklace designs in the photo." },
  { name: "2-in-1 tabletop basketball game", category: "toys", description: "A compact basketball game for friendly play at home." },
  { name: "Tabletop football game", category: "toys", description: "A family-style table football game for game night." },
  { name: "Colorful board game", category: "toys", description: "A playful tabletop game; ask us for details." },
  { name: "Spider-Man figure & launcher set", category: "toys", description: "A superhero-themed play set marked for ages 3+." },
  { name: "Mini pull-back vehicle set", category: "toys", description: "A colorful multi-vehicle set with cars and emergency vehicles." },
  { name: "Character clocks & picture frames", category: "everyday", description: "Fun character designs for a child's room or a small gift." },
  { name: "Children's 2-in-1 shampoo & conditioner", category: "everyday", description: "Children's hair-care bottles shown in the shop photo." },
  { name: "Party favor sets", category: "party", description: "Ready-to-go themed favors for birthdays and celebrations." },
  { name: "Children's sewing machine play set", category: "toys", description: "A pretend-play sewing machine set shown in the photo." },
  { name: "Happy Family dress-up play set", category: "toys", description: "A pretend-play set with a toy iron and sewing machine." },
  { name: "40-piece die-cast car set", category: "toys", description: "A collection of small die-cast cars, marked for ages 3+." },
  { name: "Early-learning games & activity toys", category: "toys", description: "A photo selection of colorful educational games and toys." },
  { name: "Colored pencils & creative stationery", category: "stationery", description: "Coloring supplies for schoolwork and art time." },
  { name: "Calculators, pens & school supplies", category: "stationery", description: "School and desk essentials shown together in the display." },
  { name: "Tissues, notebooks & paper goods", category: "everyday", description: "A practical mix of paper goods and everyday stationery." },
  { name: "Chocolate bars, biscuits & sweets", category: "sweets", description: "A selection of well-known sweet treats from the shop shelf." },
  { name: "Notebooks & copy paper", category: "stationery", description: "Paper supplies for notes, homework and everyday use." },
  { name: "Remote-control model cars", category: "toys", description: "Model vehicles shown in the shop photo; ask about available colors." },
  { name: "Hello Kitty ride-on toy car", category: "toys", description: "A pink character-themed toy car shown in the photo." },
  { name: "Children's interest play set", category: "toys", description: "A pretend-play kit with colorful accessories for imaginative play." },
  { name: "Colorful play balls", category: "toys", description: "Bright balls for playtime; ask us about sizes and designs." },
  { name: "Flower hair clips & claw clips", category: "accessories", description: "Decorative flower clips and everyday hair claws." },
  { name: "Everyday socks", category: "accessories", description: "A selection of socks in assorted colors and styles." },
  { name: "Party decorations & celebration extras", category: "party", description: "Browse the photo for small party and gift-ready supplies." },
  { name: "Calculator, glue & school essentials", category: "stationery", description: "Desk and classroom supplies shown in the store display." },
  { name: "Toy cars, balloons & little surprises", category: "toys", description: "A look at some of the toys and small gifts in the shop." },
  { name: "Remote-control graffiti car", category: "toys", description: "A remote-control car with a colorful graffiti-style design." },
  { name: "Fire truck & rescue vehicle set", category: "toys", description: "A toy fire transporter with rescue vehicles and accessories." },
  { name: "Children's doctor kit", category: "toys", description: "A pretend-play medical kit in a handy carry case." },
  { name: "Happy Family dollhouse set", category: "toys", description: "A dollhouse play set with dolls and miniature furniture." },
  { name: "Pink toy microphone", category: "toys", description: "A playful microphone toy shown in its box." },
  { name: "Mini home appliances play set", category: "toys", description: "A pretend-play set with miniature home appliances." },
  { name: "Kitchen & home pretend-play set", category: "toys", description: "A colorful toy set for make-believe cooking and home play." }
];

const CATEGORY_LABELS = {
  toys: "Toys & games",
  stationery: "Stationery",
  accessories: "Accessories",
  party: "Party & gifts",
  sweets: "Sweets & treats",
  everyday: "Everyday",
  more: "More finds"
};
const PHOTO_CATALOG_DRAFTS = Array.from({ length: 69 }, (_, index) => {
  const details = PHOTO_DETAILS[index] || {
    name: `More shop find ${index + 1}`,
    category: "more",
    description: "See the photo for details, then ask us about price and availability."
  };
  return {
    id: index + 1,
    ...details,
    image: `assets/products/photo-${String(index + 1).padStart(2, "0")}.jpeg`
  };
});
const LOCAL_CATALOG_KEY = "hijazi_shop_catalog";
const LOCAL_IMAGE_DB_NAME = "hijazi_shop_images";
const LOCAL_IMAGE_STORE_NAME = "images";
let PRODUCTS = [...PHOTO_CATALOG_DRAFTS];
let supabaseClient = null;
let cloudCatalogInitialized = false;
let adminUser = null;
let localCatalogError = "";
let localImageDbPromise = null;
const localImageUrls = new Map();
const FALLBACK_IMAGE = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="480"><rect width="100%" height="100%" fill="#eee9dd"/><text x="50%" y="50%" text-anchor="middle" fill="#6d7565" font-family="sans-serif" font-size="24">Hijazi Shop</text></svg>'
);

let shoppingList = [];
let currentCategory = "all";
let currentSearch = "";

const productsGrid = document.getElementById("productsGrid");
const emptyResults = document.getElementById("emptyResults");
const resultsCount = document.getElementById("resultsCount");
const categoryFilters = document.getElementById("categoryFilters");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const resetFilterBtn = document.getElementById("resetFilterBtn");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const cartEmptyState = document.getElementById("cartEmptyState");
const cartFooter = document.getElementById("cartFooter");
const cartCountBadge = document.getElementById("cartCountBadge");
const cartTotalItems = document.getElementById("cartTotalItems");
const clearCartBtn = document.getElementById("clearCartBtn");
const startShoppingBtn = document.getElementById("startShoppingBtn");
const quickViewBackdrop = document.getElementById("quickViewBackdrop");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalBody = document.getElementById("modalBody");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navLinks = document.getElementById("navLinks");
const toastContainer = document.getElementById("toastContainer");
const openAdminBtn = document.getElementById("openAdminBtn");
const adminBackdrop = document.getElementById("adminBackdrop");
const closeAdminBtn = document.getElementById("closeAdminBtn");
const adminStatus = document.getElementById("adminStatus");
const adminLoginForm = document.getElementById("adminLoginForm");
const adminSignedIn = document.getElementById("adminSignedIn");
const adminAccountLabel = document.getElementById("adminAccountLabel");
const adminCatalogStatus = document.getElementById("adminCatalogStatus");
const importCatalogBtn = document.getElementById("importCatalogBtn");
const adminProductForm = document.getElementById("adminProductForm");
const adminProductManagement = document.getElementById("adminProductManagement");
const adminProductList = document.getElementById("adminProductList");
const adminSignOutBtn = document.getElementById("adminSignOutBtn");

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function openLocalImageDatabase() {
  if (!("indexedDB" in window)) {
    return Promise.reject(new Error("This browser does not support local product photo storage."));
  }
  if (!localImageDbPromise) {
    localImageDbPromise = new Promise((resolve, reject) => {
      const request = window.indexedDB.open(LOCAL_IMAGE_DB_NAME, 1);
      request.onupgradeneeded = () => {
        request.result.createObjectStore(LOCAL_IMAGE_STORE_NAME);
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error("Unable to open local product photo storage."));
      request.onblocked = () => reject(new Error("Local product photo storage is blocked by another browser tab."));
    });
  }
  return localImageDbPromise;
}

async function storeLocalImage(imageId, imageBlob) {
  const database = await openLocalImageDatabase();
  await new Promise((resolve, reject) => {
    const transaction = database.transaction(LOCAL_IMAGE_STORE_NAME, "readwrite");
    transaction.objectStore(LOCAL_IMAGE_STORE_NAME).put(imageBlob, imageId);
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error || new Error("Unable to save the product photo."));
    transaction.onabort = () => reject(transaction.error || new Error("Saving the product photo was cancelled."));
  });
}

async function readLocalImage(imageId) {
  const database = await openLocalImageDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(LOCAL_IMAGE_STORE_NAME, "readonly");
    const request = transaction.objectStore(LOCAL_IMAGE_STORE_NAME).get(imageId);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error || new Error("Unable to read the product photo."));
  });
}

async function removeLocalImage(imageId) {
  const database = await openLocalImageDatabase();
  await new Promise((resolve, reject) => {
    const transaction = database.transaction(LOCAL_IMAGE_STORE_NAME, "readwrite");
    transaction.objectStore(LOCAL_IMAGE_STORE_NAME).delete(imageId);
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error || new Error("Unable to remove the product photo."));
    transaction.onabort = () => reject(transaction.error || new Error("Removing the product photo was cancelled."));
  });
}

async function loadLocalCatalog() {
  const savedCatalog = localStorage.getItem(LOCAL_CATALOG_KEY);
  if (savedCatalog === null) return;

  const parsedCatalog = JSON.parse(savedCatalog);
  if (!Array.isArray(parsedCatalog) || parsedCatalog.some((product) =>
    !product ||
    (typeof product.id !== "number" && typeof product.id !== "string") ||
    typeof product.name !== "string" ||
    typeof product.category !== "string" ||
    !CATEGORY_LABELS[product.category] ||
    typeof product.description !== "string" ||
    typeof product.image !== "string"
  )) {
    throw new TypeError("The saved local shop catalog is invalid.");
  }

  for (const [imageId, imageUrl] of localImageUrls) {
    URL.revokeObjectURL(imageUrl);
    localImageUrls.delete(imageId);
  }
  PRODUCTS = await Promise.all(parsedCatalog.map(async (product) => {
    if (!product.image.startsWith("local-image:")) return product;
    const imageId = product.image.slice("local-image:".length);
    const imageBlob = await readLocalImage(imageId);
    if (!imageBlob) throw new Error(`The saved photo for "${product.name}" is missing.`);
    const imageUrl = URL.createObjectURL(imageBlob);
    localImageUrls.set(imageId, imageUrl);
    return { ...product, image: imageUrl };
  }));
}

function saveLocalCatalog() {
  const storedCatalog = PRODUCTS.map((product) => {
    const imageId = [...localImageUrls].find(([, imageUrl]) => imageUrl === product.image)?.[0];
    return {
      ...product,
      image: imageId ? `local-image:${imageId}` : product.image
    };
  });
  localStorage.setItem(LOCAL_CATALOG_KEY, JSON.stringify(storedCatalog));
}

function loadShoppingList() {
  try {
    const saved = localStorage.getItem("hijazi_shop_list");
    const savedItems = saved ? JSON.parse(saved) : [];
    if (!Array.isArray(savedItems)) {
      throw new TypeError("Saved shopping list must be an array");
    }

    shoppingList = savedItems.filter((item) =>
      item && PRODUCTS.some((product) => String(product.id) === String(item.id))
    ).map((item) => {
      const product = PRODUCTS.find((entry) => String(entry.id) === String(item.id));
      return { id: product.id, name: product.name, image: product.image, quantity: Math.max(1, Number(item.quantity) || 1) };
    });
  } catch (error) {
    console.error("Unable to load the saved shopping list:", error);
    shoppingList = [];
  }
}

function saveShoppingList() {
  try {
    localStorage.setItem("hijazi_shop_list", JSON.stringify(shoppingList));
  } catch (error) {
    console.error("Unable to save the shopping list:", error);
    showToast("Your list could not be saved on this device.", "error");
  }
}

function renderProducts() {
  const query = currentSearch.trim().toLowerCase();
  const filtered = PRODUCTS.filter((product) => {
    const matchesCategory = currentCategory === "all" || product.category === currentCategory;
    const searchable = `${product.name} ${CATEGORY_LABELS[product.category] || ""} ${product.description}`.toLowerCase();
    return matchesCategory && (!query || searchable.includes(query));
  });

  emptyResults.hidden = filtered.length !== 0;
  productsGrid.hidden = filtered.length === 0;
  const categoryLabel = currentCategory === "all" ? "all categories" : CATEGORY_LABELS[currentCategory];
  resultsCount.textContent = `Showing ${filtered.length} shop photos · ${categoryLabel}`;
  productsGrid.innerHTML = filtered.map((product) => {
    const inList = shoppingList.some((item) => item.id === product.id);
    const categoryName = CATEGORY_LABELS[product.category] || product.category;
    return `
      <article class="product-card">
        <div class="product-image-wrap">
          <span class="photo-label">${product.category === "more" ? "More finds" : "In the shop"}</span>
          <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';">
          <button class="quick-view-overlay-btn" type="button" onclick="openQuickView('${escapeHTML(product.id)}')">View details <span aria-hidden="true">↗</span></button>
        </div>
        <div class="product-info">
          <div class="product-category">${escapeHTML(categoryName)}</div>
          <h3 class="product-name">${escapeHTML(product.name)}</h3>
          <p class="product-description">${escapeHTML(product.description)}</p>
          <div class="product-bottom">
            <span class="price-prompt">Ask for price</span>
            <button class="add-to-cart-btn${inList ? " is-saved" : ""}" type="button" onclick="addToList('${escapeHTML(product.id)}')" aria-label="${inList ? "Remove " + escapeHTML(product.name) + " from" : "Add " + escapeHTML(product.name) + " to"} your list">
              ${inList ? "✓ Saved" : "+ Add to list"}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function addToList(productId) {
  const product = PRODUCTS.find((entry) => String(entry.id) === String(productId));
  if (!product) return;

  const existing = shoppingList.find((item) => String(item.id) === String(product.id));
  if (existing) {
    shoppingList = shoppingList.filter((item) => String(item.id) !== String(product.id));
    showToast(`Removed "${product.name}" from your list.`, "info");
  } else {
    shoppingList.push({ id: product.id, name: product.name, image: product.image, quantity: 1 });
    showToast(`Saved "${product.name}" to your list.`, "success");
  }
  saveShoppingList();
  renderProducts();
  updateListUI();
}

function removeFromList(productId) {
  shoppingList = shoppingList.filter((item) => String(item.id) !== String(productId));
  saveShoppingList();
  renderProducts();
  updateListUI();
}

function updateQuantity(productId, delta) {
  const item = shoppingList.find((entry) => String(entry.id) === String(productId));
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) {
    removeFromList(productId);
    return;
  }
  saveShoppingList();
  updateListUI();
}

function clearList() {
  if (shoppingList.length === 0) return;
  shoppingList = [];
  saveShoppingList();
  renderProducts();
  updateListUI();
  showToast("Your list has been cleared.", "info");
}

function updateListUI() {
  const itemCount = shoppingList.reduce((total, item) => total + item.quantity, 0);
  cartCountBadge.textContent = itemCount;
  cartTotalItems.textContent = itemCount;
  const isEmpty = shoppingList.length === 0;
  cartEmptyState.hidden = !isEmpty;
  cartItemsContainer.hidden = isEmpty;
  cartFooter.hidden = isEmpty;

  cartItemsContainer.innerHTML = shoppingList.map((item) => `
    <article class="cart-item">
      <img src="${escapeHTML(item.image)}" alt="" class="cart-item-img" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';">
      <div class="cart-item-info">
        <h4 class="cart-item-title">${escapeHTML(item.name)}</h4>
        <span class="price-prompt">Ask for price</span>
        <div class="cart-item-controls">
          <div class="qty-control" aria-label="Quantity">
            <button class="qty-btn" type="button" onclick="updateQuantity('${escapeHTML(item.id)}', -1)" aria-label="Decrease quantity">−</button>
            <span class="qty-display">${item.quantity}</span>
            <button class="qty-btn" type="button" onclick="updateQuantity('${escapeHTML(item.id)}', 1)" aria-label="Increase quantity">+</button>
          </div>
          <button class="cart-item-delete" type="button" onclick="removeFromList('${escapeHTML(item.id)}')">Remove</button>
        </div>
      </div>
    </article>
  `).join("");
}

function openList() {
  cartDrawer.classList.add("open");
  cartBackdrop.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeList() {
  cartDrawer.classList.remove("open");
  cartBackdrop.classList.remove("open");
  document.body.style.overflow = "";
}

function openQuickView(productId) {
  const product = PRODUCTS.find((entry) => String(entry.id) === String(productId));
  if (!product) return;
  const inList = shoppingList.some((item) => String(item.id) === String(product.id));
  const categoryName = CATEGORY_LABELS[product.category] || product.category;
  modalBody.innerHTML = `
    <div class="modal-img-wrap"><img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"></div>
    <div class="modal-details">
      <span class="modal-category">${escapeHTML(categoryName)}</span>
      <h2 class="modal-title" id="modalTitle">${escapeHTML(product.name)}</h2>
      <p class="modal-desc">${escapeHTML(product.description)}</p>
      <div class="detail-note"><span>✳</span><p>Ask us to confirm the current price, options and availability before ordering.</p></div>
      <button class="btn btn-primary modal-list-btn" type="button" onclick="addToList('${escapeHTML(product.id)}'); closeQuickView();">${inList ? "Remove from my list" : "Add to my list"}</button>
      <a class="modal-whatsapp-link" href="https://www.whatsapp.com/channel/0029Vb9JtnS002T5Bqzrsi0y" target="_blank" rel="noopener noreferrer">Visit Hijazi Shop on WhatsApp ↗</a>
    </div>
  `;
  quickViewBackdrop.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeQuickView() {
  quickViewBackdrop.classList.remove("open");
  document.body.style.overflow = "";
}

function showToast(message, type = "info") {
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  toastContainer.appendChild(toast);
  window.setTimeout(() => {
    toast.remove();
  }, 3000);
}

function initializeSupabase() {
  const config = window.HIJAZI_SUPABASE_CONFIG;
  if (!config || !config.url || config.url.includes("YOUR_SUPABASE") || !config.anonKey || config.anonKey.includes("YOUR_SUPABASE")) {
    return false;
  }
  if (!window.supabase || typeof window.supabase.createClient !== "function") {
    console.error("Supabase's browser library did not load.");
    return false;
  }

  try {
    supabaseClient = window.supabase.createClient(config.url, config.anonKey);
    refreshCloudCatalog();
    return true;
  } catch (error) {
    console.error("Unable to initialize the shared catalog:", error);
    return false;
  }
}

function mapCloudProduct(record) {
  const storageResult = record.image_path
    ? supabaseClient.storage.from("hijazi-products").getPublicUrl(record.image_path)
    : null;
  const numericId = /^\d+$/.test(record.id) ? Number(record.id) : record.id;
  return {
    id: numericId,
    name: record.name,
    category: record.category,
    description: record.description,
    image: storageResult ? storageResult.data.publicUrl : record.image_url
  };
}

async function refreshCloudCatalog() {
  if (!supabaseClient) return false;
  try {
    const { data: state, error: stateError } = await supabaseClient
      .from("shop_catalog_state")
      .select("initialized")
      .eq("id", true)
      .single();
    if (stateError) throw stateError;
    cloudCatalogInitialized = state.initialized;

    if (cloudCatalogInitialized) {
      const { data, error } = await supabaseClient
        .from("shop_products")
        .select("id, name, category, description, image_url, image_path, created_at")
        .order("created_at", { ascending: true });
      if (error) throw error;
      PRODUCTS = data.map(mapCloudProduct);
      loadShoppingList();
      saveShoppingList();
      renderProducts();
      updateListUI();
    }
    return true;
  } catch (error) {
    console.error("Unable to load the shared catalog:", error);
    showToast("The shared catalog could not be loaded. Check the Supabase setup.", "error");
    if (!adminBackdrop.hidden) {
      adminStatus.textContent = `The shared catalog could not be loaded: ${error.message}`;
    }
    return false;
  }
}

function openAdminPanel() {
  adminBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
  if (!supabaseClient) {
    adminLoginForm.hidden = true;
    adminSignedIn.hidden = false;
    adminAccountLabel.textContent = "Local browser manager (no sign-in)";
    adminStatus.textContent = "Local mode: changes are saved only in this browser on this device. These controls are not securely admin-only and products will not sync to visitors or other devices.";
    importCatalogBtn.hidden = true;
    adminProductForm.hidden = false;
    adminProductManagement.hidden = false;
    refreshLocalAdminProducts();
    return;
  }
  adminLoginForm.hidden = false;
  adminSignedIn.hidden = true;
  adminStatus.textContent = "Sign in with your authorized administrator account.";
  supabaseClient.auth.getSession().then(({ data, error }) => {
    if (error) throw error;
    if (data.session) return verifyAdmin(data.session.user);
    adminLoginForm.hidden = false;
    adminSignedIn.hidden = true;
  }).catch((error) => {
    console.error("Unable to check the administrator session:", error);
    adminStatus.textContent = `Could not check the sign-in session: ${error.message}`;
  });
}

function closeAdminPanel() {
  adminBackdrop.hidden = true;
  document.body.style.overflow = "";
}

async function verifyAdmin(user) {
  const { data, error } = await supabaseClient
    .from("shop_admins")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();
  if (error) throw error;
  if (!data) {
    await supabaseClient.auth.signOut();
    adminUser = null;
    adminLoginForm.hidden = false;
    adminSignedIn.hidden = true;
    adminStatus.textContent = "This account is not authorized to manage the shop.";
    return;
  }
  adminUser = user;
  adminLoginForm.hidden = true;
  adminSignedIn.hidden = false;
  adminAccountLabel.textContent = `Signed in as ${user.email}`;
  adminStatus.textContent = "You are signed in as an authorized shop administrator.";
  await refreshAdminProducts();
}

async function refreshAdminProducts() {
  if (!adminUser) return false;
  const loaded = await refreshCloudCatalog();
  if (!loaded) return false;
  importCatalogBtn.hidden = cloudCatalogInitialized;
  adminProductForm.hidden = !cloudCatalogInitialized;
  adminProductManagement.hidden = !cloudCatalogInitialized;

  if (!cloudCatalogInitialized) {
    adminCatalogStatus.textContent = "The shared catalog is not set up yet. Publish the current photo listings to manage them here.";
    return true;
  }
  adminCatalogStatus.textContent = `${PRODUCTS.length} products in the shared catalog.`;
  adminProductList.innerHTML = PRODUCTS.length
    ? PRODUCTS.map((product) => `
      <li>
        <span>${escapeHTML(product.name)}<small>${escapeHTML(CATEGORY_LABELS[product.category] || product.category)}</small></span>
        <button class="btn btn-secondary admin-remove-btn" type="button" data-remove-product="${escapeHTML(product.id)}">Remove</button>
      </li>
    `).join("")
    : "<li class=\"admin-empty-list\">No products in the shared catalog.</li>";
  return true;
}

function refreshLocalAdminProducts() {
  adminCatalogStatus.textContent = localCatalogError
    ? `Local catalog could not be loaded: ${localCatalogError}`
    : `${PRODUCTS.length} products saved in this browser only.`;
  adminProductForm.hidden = Boolean(localCatalogError);
  adminProductList.innerHTML = localCatalogError
    ? "<li class=\"admin-empty-list\">Product changes are disabled until the saved catalog can be read.</li>"
    : PRODUCTS.length
    ? PRODUCTS.map((product) => `
      <li>
        <span>${escapeHTML(product.name)}<small>${escapeHTML(CATEGORY_LABELS[product.category] || product.category)}</small></span>
        <button class="btn btn-secondary admin-remove-btn" type="button" data-remove-product="${escapeHTML(product.id)}">Remove</button>
      </li>
    `).join("")
    : "<li class=\"admin-empty-list\">No products in the local catalog.</li>";
}

async function publishPhotoCatalog() {
  if (!adminUser || cloudCatalogInitialized) return;
  const confirmed = window.confirm(
    `Publish all ${PHOTO_CATALOG_DRAFTS.length} current photo listings to the shared shop catalog? This adds the listings without prices or stock claims.`
  );
  if (!confirmed) return;

  importCatalogBtn.disabled = true;
  adminCatalogStatus.textContent = "Publishing the photo listings...";
  try {
    const draftRows = PHOTO_CATALOG_DRAFTS.map((product) => ({
      id: String(product.id),
      name: product.name,
      category: product.category,
      description: product.description,
      image_url: product.image,
      image_path: null
    }));
    const { error: insertError } = await supabaseClient
      .from("shop_products")
      .upsert(draftRows, { onConflict: "id", ignoreDuplicates: true });
    if (insertError) throw insertError;

    const { error: stateError } = await supabaseClient
      .from("shop_catalog_state")
      .update({ initialized: true })
      .eq("id", true);
    if (stateError) throw stateError;
    const refreshed = await refreshAdminProducts();
    if (!refreshed) {
      adminCatalogStatus.textContent = "The photo listings were published, but the catalog could not be refreshed.";
      return;
    }
    showToast("The photo listings are now in the shared catalog.", "success");
  } catch (error) {
    console.error("Unable to publish the photo listings:", error);
    adminCatalogStatus.textContent = `The photo listings could not be published: ${error.message}`;
  } finally {
    importCatalogBtn.disabled = false;
  }
}

async function addCloudProduct(event) {
  event.preventDefault();
  if (!supabaseClient) {
    await addLocalProduct();
    return;
  }
  if (!adminUser || !cloudCatalogInitialized) return;
  const name = document.getElementById("newProductName").value.trim();
  const category = document.getElementById("newProductCategory").value;
  const description = document.getElementById("newProductDescription").value.trim();
  const imageFile = document.getElementById("newProductImage").files[0];
  if (!name || !description) {
    adminCatalogStatus.textContent = "Enter a product name and description before adding it.";
    return;
  }
  if (!imageFile || !["image/jpeg", "image/png", "image/webp"].includes(imageFile.type) || imageFile.size > 10 * 1024 * 1024) {
    adminCatalogStatus.textContent = "Choose a JPG, PNG or WebP photo smaller than 10 MB.";
    return;
  }
  if (!window.confirm(`Add "${name}" to the shared shop catalog?`)) return;

  const submitButton = adminProductForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  adminCatalogStatus.textContent = "Uploading the product photo...";
  let imagePath = null;
  try {
    const safeFileName = imageFile.name.replace(/[^a-zA-Z0-9._-]/g, "-");
    imagePath = `${adminUser.id}/${crypto.randomUUID()}-${safeFileName}`;
    const { error: uploadError } = await supabaseClient
      .storage.from("hijazi-products")
      .upload(imagePath, imageFile, { contentType: imageFile.type, upsert: false });
    if (uploadError) throw uploadError;

    const { error: insertError } = await supabaseClient
      .from("shop_products")
      .insert({
        id: crypto.randomUUID(),
        name,
        category,
        description,
        image_path: imagePath
      });
    if (insertError) throw insertError;

    adminProductForm.reset();
    await refreshAdminProducts();
    showToast(`Added "${name}" to the shop.`, "success");
  } catch (error) {
    console.error("Unable to add the product:", error);
    adminCatalogStatus.textContent = `The product could not be added: ${error.message}`;
    if (imagePath) {
      try {
        const { error: cleanupError } = await supabaseClient.storage.from("hijazi-products").remove([imagePath]);
        if (cleanupError) console.error("Unable to clean up the unused product photo:", cleanupError);
      } catch (cleanupError) {
        console.error("Unable to clean up the unused product photo:", cleanupError);
      }
    }
  } finally {
    submitButton.disabled = false;
  }
}

async function addLocalProduct() {
  if (localCatalogError) return;
  const name = document.getElementById("newProductName").value.trim();
  const category = document.getElementById("newProductCategory").value;
  const description = document.getElementById("newProductDescription").value.trim();
  const imageFile = document.getElementById("newProductImage").files[0];
  if (!name || !description) {
    adminCatalogStatus.textContent = "Enter a product name and description before adding it.";
    return;
  }
  if (!imageFile || !["image/jpeg", "image/png", "image/webp"].includes(imageFile.type) || imageFile.size > 10 * 1024 * 1024) {
    adminCatalogStatus.textContent = "Choose a JPG, PNG or WebP photo smaller than 10 MB.";
    return;
  }
  if (!window.confirm(`Add "${name}" to this browser's local shop catalog? Other devices will not see this change.`)) return;

  const submitButton = adminProductForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  adminCatalogStatus.textContent = "Saving the product in this browser...";
  const imageId = `local-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  let imageStored = false;
  const previousProducts = PRODUCTS;
  try {
    await storeLocalImage(imageId, imageFile);
    imageStored = true;
    PRODUCTS = [...PRODUCTS, {
      id: imageId,
      name,
      category,
      description,
      image: `local-image:${imageId}`
    }];
    saveLocalCatalog();
    const imageUrl = URL.createObjectURL(imageFile);
    localImageUrls.set(imageId, imageUrl);
    PRODUCTS[PRODUCTS.length - 1].image = imageUrl;
    adminProductForm.reset();
    renderProducts();
    refreshLocalAdminProducts();
    showToast(`Added "${name}" to this browser's catalog.`, "success");
  } catch (error) {
    PRODUCTS = previousProducts;
    console.error("Unable to save the local product:", error);
    adminCatalogStatus.textContent = `The product could not be saved in this browser: ${error.message}`;
    if (imageStored) {
      try {
        await removeLocalImage(imageId);
      } catch (cleanupError) {
        console.error("Unable to clean up the unsaved local product photo:", cleanupError);
      }
    }
  } finally {
    submitButton.disabled = false;
  }
}

async function removeCloudProduct(productId) {
  if (!supabaseClient) {
    await removeLocalProduct(productId);
    return;
  }
  if (!adminUser) return;
  const product = PRODUCTS.find((entry) => String(entry.id) === String(productId));
  if (!product || !window.confirm(`Remove "${product.name}" from the shared shop catalog?`)) return;
  adminCatalogStatus.textContent = `Removing "${product.name}"...`;

  try {
    const { data, error } = await supabaseClient
      .from("shop_products")
      .delete()
      .eq("id", String(productId))
      .select("id, image_path")
      .single();
    if (error) throw error;

    let photoCleanupFailed = false;
    if (data.image_path) {
      try {
        const { error: cleanupError } = await supabaseClient.storage.from("hijazi-products").remove([data.image_path]);
        if (cleanupError) {
          console.error("The product was removed, but its photo could not be deleted:", cleanupError);
          photoCleanupFailed = true;
        }
      } catch (cleanupError) {
        console.error("The product was removed, but its photo could not be deleted:", cleanupError);
        photoCleanupFailed = true;
      }
    }
    await refreshAdminProducts();
    showToast(photoCleanupFailed ? "Product removed; its photo could not be cleaned up." : `Removed "${product.name}" from the shop.`, photoCleanupFailed ? "error" : "success");
  } catch (error) {
    console.error("Unable to remove the product:", error);
    adminCatalogStatus.textContent = `The product could not be removed: ${error.message}`;
  }
}

async function removeLocalProduct(productId) {
  if (localCatalogError) return;
  const product = PRODUCTS.find((entry) => String(entry.id) === String(productId));
  if (!product || !window.confirm(`Remove "${product.name}" from this browser's local shop catalog? Other devices will not be affected.`)) return;

  const previousProducts = PRODUCTS;
  PRODUCTS = PRODUCTS.filter((entry) => String(entry.id) !== String(productId));
  try {
    saveLocalCatalog();
  } catch (error) {
    PRODUCTS = previousProducts;
    console.error("Unable to update the local catalog:", error);
    adminCatalogStatus.textContent = `The product could not be removed: ${error.message}`;
    return;
  }

  shoppingList = shoppingList.filter((item) => String(item.id) !== String(productId));
  saveShoppingList();
  renderProducts();
  updateListUI();
  refreshLocalAdminProducts();

  const imageEntry = [...localImageUrls].find(([, imageUrl]) => imageUrl === product.image);
  if (imageEntry) {
    const [imageId, imageUrl] = imageEntry;
    URL.revokeObjectURL(imageUrl);
    localImageUrls.delete(imageId);
    try {
      await removeLocalImage(imageId);
    } catch (error) {
      console.error("The product was removed, but its local photo could not be deleted:", error);
      adminCatalogStatus.textContent = `The product was removed, but its saved photo could not be deleted: ${error.message}`;
    }
  }
  showToast(`Removed "${product.name}" from this browser's catalog.`, "success");
}

function resetFilters() {
  searchInput.value = "";
  currentSearch = "";
  clearSearchBtn.hidden = true;
  currentCategory = "all";
  categoryFilters.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.classList.toggle("active", pill.dataset.category === "all");
  });
  renderProducts();
}

function initEvents() {
  categoryFilters.addEventListener("click", (event) => {
    const pill = event.target.closest(".filter-pill");
    if (!pill) return;
    categoryFilters.querySelectorAll(".filter-pill").forEach((item) => item.classList.remove("active"));
    pill.classList.add("active");
    currentCategory = pill.dataset.category;
    renderProducts();
  });

  searchInput.addEventListener("input", () => {
    currentSearch = searchInput.value;
    clearSearchBtn.hidden = !currentSearch;
    renderProducts();
  });
  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    currentSearch = "";
    clearSearchBtn.hidden = true;
    renderProducts();
    searchInput.focus();
  });
  resetFilterBtn.addEventListener("click", resetFilters);
  openCartBtn.addEventListener("click", openList);
  closeCartBtn.addEventListener("click", closeList);
  cartBackdrop.addEventListener("click", closeList);
  clearCartBtn.addEventListener("click", clearList);
  startShoppingBtn.addEventListener("click", () => {
    closeList();
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  });
  closeModalBtn.addEventListener("click", closeQuickView);
  quickViewBackdrop.addEventListener("click", (event) => {
    if (event.target === quickViewBackdrop) closeQuickView();
  });

  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("mobile-open");
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("mobile-open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });
  openAdminBtn.addEventListener("click", openAdminPanel);
  closeAdminBtn.addEventListener("click", closeAdminPanel);
  adminBackdrop.addEventListener("click", (event) => {
    if (event.target === adminBackdrop) closeAdminPanel();
  });
  adminLoginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!supabaseClient) return;
    adminStatus.textContent = "Signing in...";
    try {
      const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: document.getElementById("adminEmail").value.trim(),
        password: document.getElementById("adminPassword").value
      });
      if (error) throw error;
      await verifyAdmin(data.user);
    } catch (error) {
      console.error("Administrator sign-in or verification failed:", error);
      adminStatus.textContent = `Sign-in or administrator verification failed: ${error.message}`;
    }
  });
  adminSignOutBtn.addEventListener("click", async () => {
    try {
      const { error } = await supabaseClient.auth.signOut();
      if (error) throw error;
      adminUser = null;
      adminLoginForm.hidden = false;
      adminSignedIn.hidden = true;
      adminStatus.textContent = "You have signed out.";
    } catch (error) {
      console.error("Unable to sign out the administrator:", error);
      adminCatalogStatus.textContent = `Sign-out failed: ${error.message}`;
    }
  });
  importCatalogBtn.addEventListener("click", publishPhotoCatalog);
  adminProductForm.addEventListener("submit", addCloudProduct);
  adminProductList.addEventListener("click", (event) => {
    const removeButton = event.target.closest("[data-remove-product]");
    if (removeButton) removeCloudProduct(removeButton.dataset.removeProduct);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeList();
      closeQuickView();
      closeAdminPanel();
    }
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  initEvents();
  const usingCloudCatalog = initializeSupabase();
  if (!usingCloudCatalog) {
    try {
      await loadLocalCatalog();
    } catch (error) {
      localCatalogError = error.message;
      console.error("Unable to load the local catalog:", error);
      showToast("The saved local catalog could not be loaded. Product management is paused.", "error");
    }
  }
  loadShoppingList();
  renderProducts();
  updateListUI();
});
