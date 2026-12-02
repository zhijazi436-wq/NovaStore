const PHOTO_DETAILS = [
  { name: "لوحة تعليم الحروف والأشكال", category: "toys", description: "حروف وأشكال ملونة للتعلم واللعب في سنوات الطفولة الأولى." },
  { name: "كتب تعليمية وأنشطة للأطفال", category: "stationery", description: "كتب وأنشطة ممتعة للأطفال محبي الاستكشاف." },
  { name: "دمى وألعاب تمثيل وإكسسوارات شعر", category: "toys", description: "تشكيلة مرحة من الدمى وألعاب التمثيل وإكسسوارات الأطفال." },
  { name: "مشابك شعر ودبابيس ولوازم حفلات", category: "party", description: "تشكيلة ملونة من الإكسسوارات الصغيرة ولوازم الاحتفال." },
  { name: "قلادات ومشابك شعر وإكسسوارات", category: "accessories", description: "تصفحوا الصورة لاكتشاف القلادات وإكسسوارات الاستخدام اليومي." },
  { name: "كرات ملونة وألعاب خارجية", category: "toys", description: "ألعاب ملونة للحركة والمرح في الهواء الطلق." },
  { name: "أدوات أشغال يدوية وقرطاسية", category: "stationery", description: "تشكيلة عملية من لوازم المدرسة والأشغال اليدوية والاستخدام اليومي." },
  { name: "مشروبات وحلويات ووجبات خفيفة", category: "sweets", description: "بعض المشروبات والحلويات الظاهرة في صور المتجر." },
  { name: "أقلام ودفاتر ولوازم مدرسية", category: "stationery", description: "مستلزمات مفيدة للدراسة والواجبات والأنشطة الإبداعية." },
  { name: "شطرنج وأونو وألعاب لوحية عائلية", category: "toys", description: "ألعاب كلاسيكية تجمع أفراد العائلة حول طاولة اللعب." },
  { name: "ساعات زينة ومستلزمات منزلية", category: "everyday", description: "تعرفوا على الساعات وبعض المستلزمات اليومية في المتجر." },
  { name: "ألعاب مائية وكرات ملونة", category: "toys", description: "خيارات مرحة للصغار؛ اسألونا عن الأنواع المتوفرة." },
  { name: "قلادات بتعليقة", category: "accessories", description: "قلادات مزينة بتعليقات وتصاميم متنوعة." },
  { name: "أدوات رموش ومشابك من الستانلس ستيل", category: "accessories", description: "إكسسوارات للعناية الشخصية ظاهرة في صورة المنتج." },
  { name: "عجينة تشكيل ملونة", category: "toys", description: "تشكيلة زاهية للعب الإبداعي وصنع الأشكال." },
  { name: "قلادات بتصاميم ناعمة", category: "accessories", description: "ألقوا نظرة عن قرب على تصاميم القلادات في الصورة." },
  { name: "لعبة كرة سلة مكتبية ٢ في ١", category: "toys", description: "لعبة كرة سلة صغيرة للتنافس والمرح في المنزل." },
  { name: "لعبة كرة قدم للطاولة", category: "toys", description: "لعبة كرة قدم عائلية مناسبة لأمسيات اللعب." },
  { name: "لعبة لوحية ملونة", category: "toys", description: "لعبة مرحة للطاولة؛ اسألونا لمزيد من التفاصيل." },
  { name: "مجسم سبايدر مان مع قاذف", category: "toys", description: "مجموعة لعب بطابع الأبطال الخارقين ومناسبة للأعمار من ٣ سنوات فأكثر." },
  { name: "مجموعة مركبات صغيرة تعمل بالسحب", category: "toys", description: "مجموعة ملونة من السيارات ومركبات الطوارئ الصغيرة." },
  { name: "ساعات وإطارات صور بشخصيات محبوبة", category: "everyday", description: "تصاميم مرحة لغرفة الأطفال أو لتقديمها كهدية صغيرة." },
  { name: "شامبو وبلسم للأطفال ٢ في ١", category: "everyday", description: "عبوات للعناية بشعر الأطفال ظاهرة في صورة المتجر." },
  { name: "مجموعات توزيعات للحفلات", category: "party", description: "توزيعات جاهزة بطابع مميز لأعياد الميلاد والاحتفالات." },
  { name: "لعبة ماكينة خياطة للأطفال", category: "toys", description: "مجموعة لعب تمثيلي لماكينة خياطة كما تظهر في الصورة." },
  { name: "مجموعة تنكر وتمثيل عائلية", category: "toys", description: "مجموعة لعب تمثيلي تضم مكواة وماكينة خياطة للأطفال." },
  { name: "مجموعة ٤٠ سيارة معدنية", category: "toys", description: "مجموعة سيارات معدنية صغيرة، موصى بها للأعمار من ٣ سنوات فأكثر." },
  { name: "ألعاب تعليمية وأنشطة للأطفال", category: "toys", description: "تشكيلة مصورة من الألعاب والأنشطة التعليمية الملونة." },
  { name: "أقلام تلوين وقرطاسية إبداعية", category: "stationery", description: "مستلزمات تلوين للمدرسة ووقت الرسم." },
  { name: "آلات حاسبة وأقلام ولوازم مدرسية", category: "stationery", description: "مستلزمات الدراسة والمكتب كما تظهر في العرض." },
  { name: "مناديل ودفاتر ومستلزمات ورقية", category: "everyday", description: "تشكيلة عملية من المستلزمات الورقية والقرطاسية اليومية." },
  { name: "ألواح شوكولاتة وبسكويت وحلويات", category: "sweets", description: "تشكيلة من الحلويات المعروفة على رف المتجر." },
  { name: "دفاتر وورق تصوير", category: "stationery", description: "مستلزمات ورقية للملاحظات والواجبات والاستخدام اليومي." },
  { name: "سيارات مجسمة بالتحكم عن بُعد", category: "toys", description: "سيارات مجسمة كما تظهر في صورة المتجر؛ اسألونا عن الألوان المتوفرة." },
  { name: "سيارة ركوب للأطفال بتصميم هيلو كيتي", category: "toys", description: "سيارة لعب وردية للأطفال بتصميم شخصية محبوبة." },
  { name: "مجموعة ألعاب تمثيل للأطفال", category: "toys", description: "مجموعة لعب تمثيلي مع إكسسوارات ملونة لابتكار القصص." },
  { name: "كرات لعب ملونة", category: "toys", description: "كرات زاهية لوقت اللعب؛ اسألونا عن الأحجام والتصاميم." },
  { name: "مشابك شعر بالزهور ومشابك كبيرة", category: "accessories", description: "مشابك شعر مزينة بالزهور ومشابك عملية للاستخدام اليومي." },
  { name: "جوارب للاستخدام اليومي", category: "accessories", description: "تشكيلة من الجوارب بألوان وتصاميم متنوعة." },
  { name: "زينة حفلات ولمسات احتفالية", category: "party", description: "تصفحوا الصورة لاكتشاف لوازم الحفلات والهدايا الصغيرة." },
  { name: "آلة حاسبة وغراء ولوازم مدرسية", category: "stationery", description: "مستلزمات للمكتب والصف الدراسي كما تظهر في العرض." },
  { name: "سيارات ألعاب وبالونات ومفاجآت صغيرة", category: "toys", description: "ألقوا نظرة على بعض الألعاب والهدايا الصغيرة في المتجر." },
  { name: "سيارة تحكم عن بُعد بتصميم ملون", category: "toys", description: "سيارة تعمل بالتحكم عن بُعد بتصميم ملون." },
  { name: "شاحنة إطفاء ومجموعة مركبات إنقاذ", category: "toys", description: "شاحنة ألعاب مع مركبات إنقاذ وإكسسوارات." },
  { name: "مجموعة طبيب للأطفال", category: "toys", description: "مجموعة لعب طبيب للأطفال داخل حقيبة عملية." },
  { name: "مجموعة بيت دمى العائلة السعيدة", category: "toys", description: "بيت دمى للعب يضم دمى وأثاثاً صغيراً." },
  { name: "ميكروفون لعبة وردي", category: "toys", description: "ميكروفون لعبة مرح كما يظهر في علبته." },
  { name: "مجموعة ألعاب أجهزة منزلية صغيرة", category: "toys", description: "مجموعة لعب تمثيلي تضم أجهزة منزلية مصغرة." },
  { name: "مجموعة لعب للمطبخ والمنزل", category: "toys", description: "ألعاب ملونة للطبخ واللعب التخيلي في المنزل." }
];

const CATEGORY_LABELS = {
  toys: "ألعاب وتسالي",
  stationery: "قرطاسية",
  accessories: "إكسسوارات",
  party: "حفلات وهدايا",
  sweets: "حلويات",
  everyday: "مستلزمات يومية",
  more: "منتجات أخرى"
};
const PHOTO_CATALOG_DRAFTS = Array.from({ length: 69 }, (_, index) => {
  const details = PHOTO_DETAILS[index] || {
    name: `منتج متنوع ${index + 1}`,
    category: "more",
    description: "شاهدوا الصورة للتعرف على المنتج، واسألونا عن السعر والتوفر."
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
  '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="480"><rect width="100%" height="100%" fill="#eee9dd"/><text x="50%" y="50%" text-anchor="middle" fill="#6d7565" font-family="sans-serif" font-size="24">متجر حجازي</text></svg>'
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
    return Promise.reject(new Error("هذا المتصفح لا يدعم تخزين صور المنتجات محلياً."));
  }
  if (!localImageDbPromise) {
    localImageDbPromise = new Promise((resolve, reject) => {
      const request = window.indexedDB.open(LOCAL_IMAGE_DB_NAME, 1);
      request.onupgradeneeded = () => {
        request.result.createObjectStore(LOCAL_IMAGE_STORE_NAME);
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error("تعذر فتح مساحة تخزين صور المنتجات."));
      request.onblocked = () => reject(new Error("تخزين صور المنتجات محظور بسبب علامة تبويب أخرى."));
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
    transaction.onerror = () => reject(transaction.error || new Error("تعذر حفظ صورة المنتج."));
    transaction.onabort = () => reject(transaction.error || new Error("أُلغي حفظ صورة المنتج."));
  });
}

async function readLocalImage(imageId) {
  const database = await openLocalImageDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(LOCAL_IMAGE_STORE_NAME, "readonly");
    const request = transaction.objectStore(LOCAL_IMAGE_STORE_NAME).get(imageId);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error || new Error("تعذرت قراءة صورة المنتج."));
  });
}

async function removeLocalImage(imageId) {
  const database = await openLocalImageDatabase();
  await new Promise((resolve, reject) => {
    const transaction = database.transaction(LOCAL_IMAGE_STORE_NAME, "readwrite");
    transaction.objectStore(LOCAL_IMAGE_STORE_NAME).delete(imageId);
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error || new Error("تعذرت إزالة صورة المنتج."));
    transaction.onabort = () => reject(transaction.error || new Error("أُلغيت إزالة صورة المنتج."));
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
    throw new TypeError("قائمة منتجات المتجر المحفوظة في هذا المتصفح غير صالحة.");
  }

  for (const [imageId, imageUrl] of localImageUrls) {
    URL.revokeObjectURL(imageUrl);
    localImageUrls.delete(imageId);
  }
  PRODUCTS = await Promise.all(parsedCatalog.map(async (product) => {
    if (!product.image.startsWith("local-image:")) return product;
    const imageId = product.image.slice("local-image:".length);
    const imageBlob = await readLocalImage(imageId);
    if (!imageBlob) throw new Error(`صورة المنتج «${product.name}» غير موجودة في التخزين.`);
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
      throw new TypeError("قائمة التسوق المحفوظة يجب أن تكون قائمة منتجات.");
    }

    shoppingList = savedItems.filter((item) =>
      item && PRODUCTS.some((product) => String(product.id) === String(item.id))
    ).map((item) => {
      const product = PRODUCTS.find((entry) => String(entry.id) === String(item.id));
      return { id: product.id, name: product.name, image: product.image, quantity: Math.max(1, Number(item.quantity) || 1) };
    });
  } catch (error) {
    console.error("تعذر تحميل قائمة التسوق المحفوظة:", error);
    shoppingList = [];
  }
}

function saveShoppingList() {
  try {
    localStorage.setItem("hijazi_shop_list", JSON.stringify(shoppingList));
  } catch (error) {
    console.error("تعذر حفظ قائمة التسوق:", error);
    showToast("تعذر حفظ قائمتكم على هذا الجهاز.", "error");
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
  const categoryLabel = currentCategory === "all" ? "كل الفئات" : CATEGORY_LABELS[currentCategory];
  resultsCount.textContent = `عدد المنتجات: ${new Intl.NumberFormat("ar").format(filtered.length)} · ${categoryLabel}`;
  productsGrid.innerHTML = filtered.map((product) => {
    const inList = shoppingList.some((item) => item.id === product.id);
    const categoryName = CATEGORY_LABELS[product.category] || product.category;
    return `
      <article class="product-card">
        <div class="product-image-wrap">
          <span class="photo-label">${product.category === "more" ? "منتجات متنوعة" : "من متجرنا"}</span>
          <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';">
          <button class="quick-view-overlay-btn" type="button" onclick="openQuickView('${escapeHTML(product.id)}')">عرض التفاصيل <span aria-hidden="true">↖</span></button>
        </div>
        <div class="product-info">
          <div class="product-category">${escapeHTML(categoryName)}</div>
          <h3 class="product-name">${escapeHTML(product.name)}</h3>
          <p class="product-description">${escapeHTML(product.description)}</p>
          <div class="product-bottom">
            <span class="price-prompt">اسألوا عن السعر</span>
            <button class="add-to-cart-btn${inList ? " is-saved" : ""}" type="button" onclick="addToList('${escapeHTML(product.id)}')" aria-label="${inList ? "إزالة " + escapeHTML(product.name) + " من" : "إضافة " + escapeHTML(product.name) + " إلى"} قائمتكم">
              ${inList ? "✓ تمت الإضافة" : "+ أضف إلى القائمة"}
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
    showToast(`تمت إزالة «${product.name}» من قائمتكم.`, "info");
  } else {
    shoppingList.push({ id: product.id, name: product.name, image: product.image, quantity: 1 });
    showToast(`أُضيف «${product.name}» إلى قائمتكم.`, "success");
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
  showToast("تم إفراغ قائمتكم.", "info");
}

function updateListUI() {
  const itemCount = shoppingList.reduce((total, item) => total + item.quantity, 0);
  const formattedItemCount = new Intl.NumberFormat("ar").format(itemCount);
  cartCountBadge.textContent = formattedItemCount;
  cartTotalItems.textContent = formattedItemCount;
  const isEmpty = shoppingList.length === 0;
  cartEmptyState.hidden = !isEmpty;
  cartItemsContainer.hidden = isEmpty;
  cartFooter.hidden = isEmpty;

  cartItemsContainer.innerHTML = shoppingList.map((item) => `
    <article class="cart-item">
      <img src="${escapeHTML(item.image)}" alt="" class="cart-item-img" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';">
      <div class="cart-item-info">
        <h4 class="cart-item-title">${escapeHTML(item.name)}</h4>
        <span class="price-prompt">اسألوا عن السعر</span>
        <div class="cart-item-controls">
          <div class="qty-control" aria-label="الكمية">
            <button class="qty-btn" type="button" onclick="updateQuantity('${escapeHTML(item.id)}', -1)" aria-label="تقليل الكمية">−</button>
            <span class="qty-display">${item.quantity}</span>
            <button class="qty-btn" type="button" onclick="updateQuantity('${escapeHTML(item.id)}', 1)" aria-label="زيادة الكمية">+</button>
          </div>
          <button class="cart-item-delete" type="button" onclick="removeFromList('${escapeHTML(item.id)}')">إزالة</button>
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
      <div class="detail-note"><span>✳</span><p>اسألونا عن السعر الحالي والخيارات والتوفر قبل الطلب.</p></div>
      <button class="btn btn-primary modal-list-btn" type="button" onclick="addToList('${escapeHTML(product.id)}'); closeQuickView();">${inList ? "إزالة من قائمتي" : "أضف إلى قائمتي"}</button>
      <a class="modal-whatsapp-link" href="https://www.whatsapp.com/channel/0029Vb9JtnS002T5Bqzrsi0y" target="_blank" rel="noopener noreferrer">زوروا متجر حجازي على واتساب ↖</a>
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
    console.error("تعذر تحميل مكتبة قاعدة البيانات المشتركة.");
    return false;
  }

  try {
    supabaseClient = window.supabase.createClient(config.url, config.anonKey);
    refreshCloudCatalog();
    return true;
  } catch (error) {
    console.error("تعذر تهيئة قائمة المنتجات المشتركة:", error);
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
    console.error("تعذر تحميل قائمة المنتجات المشتركة:", error);
    showToast("تعذر تحميل قائمة المنتجات المشتركة. تحققوا من إعداد Supabase.", "error");
    if (!adminBackdrop.hidden) {
      adminStatus.textContent = "تعذر تحميل قائمة المنتجات المشتركة. تحققوا من الاتصال وإعدادات قاعدة البيانات.";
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
    adminAccountLabel.textContent = "إدارة محلية للمتجر (من دون تسجيل دخول)";
    adminStatus.textContent = "الوضع المحلي: تُحفظ التغييرات في هذا المتصفح وعلى هذا الجهاز فقط. هذه الإدارة غير محمية بصلاحيات المدير، ولن تظهر التغييرات للزوار أو على الأجهزة الأخرى.";
    importCatalogBtn.hidden = true;
    adminProductForm.hidden = false;
    adminProductManagement.hidden = false;
    refreshLocalAdminProducts();
    return;
  }
  adminLoginForm.hidden = false;
  adminSignedIn.hidden = true;
  adminStatus.textContent = "سجّلوا الدخول بحساب مدير المتجر المعتمد.";
  supabaseClient.auth.getSession().then(({ data, error }) => {
    if (error) throw error;
    if (data.session) return verifyAdmin(data.session.user);
    adminLoginForm.hidden = false;
    adminSignedIn.hidden = true;
  }).catch((error) => {
    console.error("تعذر التحقق من جلسة دخول المدير:", error);
    adminStatus.textContent = "تعذر التحقق من جلسة الدخول. تحققوا من الاتصال وحاولوا مجدداً.";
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
    adminStatus.textContent = "هذا الحساب غير مخوّل لإدارة المتجر.";
    return;
  }
  adminUser = user;
  adminLoginForm.hidden = true;
  adminSignedIn.hidden = false;
  adminAccountLabel.textContent = `تم تسجيل الدخول باسم ${user.email}`;
  adminStatus.textContent = "تم تسجيل الدخول بحساب مدير المتجر المعتمد.";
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
    adminCatalogStatus.textContent = "لم تُجهّز قائمة المنتجات المشتركة بعد. انشروا صور المنتجات الحالية لإدارتها من هنا.";
    return true;
  }
  adminCatalogStatus.textContent = `عدد المنتجات في القائمة المشتركة: ${new Intl.NumberFormat("ar").format(PRODUCTS.length)}.`;
  adminProductList.innerHTML = PRODUCTS.length
    ? PRODUCTS.map((product) => `
      <li>
        <span>${escapeHTML(product.name)}<small>${escapeHTML(CATEGORY_LABELS[product.category] || product.category)}</small></span>
        <button class="btn btn-secondary admin-remove-btn" type="button" data-remove-product="${escapeHTML(product.id)}">إزالة</button>
      </li>
    `).join("")
    : "<li class=\"admin-empty-list\">لا توجد منتجات في القائمة المشتركة.</li>";
  return true;
}

function refreshLocalAdminProducts() {
  adminCatalogStatus.textContent = localCatalogError
    ? "تعذر تحميل قائمة المنتجات المحفوظة في هذا المتصفح."
    : `عدد المنتجات المحفوظة في هذا المتصفح فقط: ${new Intl.NumberFormat("ar").format(PRODUCTS.length)}.`;
  adminProductForm.hidden = Boolean(localCatalogError);
  adminProductList.innerHTML = localCatalogError
    ? "<li class=\"admin-empty-list\">إدارة المنتجات متوقفة حتى يمكن قراءة القائمة المحفوظة.</li>"
    : PRODUCTS.length
    ? PRODUCTS.map((product) => `
      <li>
        <span>${escapeHTML(product.name)}<small>${escapeHTML(CATEGORY_LABELS[product.category] || product.category)}</small></span>
        <button class="btn btn-secondary admin-remove-btn" type="button" data-remove-product="${escapeHTML(product.id)}">إزالة</button>
      </li>
    `).join("")
    : "<li class=\"admin-empty-list\">لا توجد منتجات في قائمة هذا المتصفح.</li>";
}

async function publishPhotoCatalog() {
  if (!adminUser || cloudCatalogInitialized) return;
  const confirmed = window.confirm(
    `هل تريدون نشر صور المنتجات الـ${PHOTO_CATALOG_DRAFTS.length} الحالية في القائمة المشتركة؟ ستُضاف المنتجات من دون تحديد أسعار أو مخزون.`
  );
  if (!confirmed) return;

  importCatalogBtn.disabled = true;
  adminCatalogStatus.textContent = "جارٍ نشر صور المنتجات...";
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
      adminCatalogStatus.textContent = "نُشرت صور المنتجات، لكن تعذر تحديث القائمة.";
      return;
    }
    showToast("أُضيفت صور المنتجات إلى القائمة المشتركة.", "success");
  } catch (error) {
    console.error("تعذر نشر صور المنتجات:", error);
    adminCatalogStatus.textContent = "تعذر نشر صور المنتجات. تحققوا من الاتصال وإعدادات قاعدة البيانات.";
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
    adminCatalogStatus.textContent = "أدخلوا اسم المنتج ووصفه قبل الإضافة.";
    return;
  }
  if (!imageFile || !["image/jpeg", "image/png", "image/webp"].includes(imageFile.type) || imageFile.size > 10 * 1024 * 1024) {
    adminCatalogStatus.textContent = "اختاروا صورة JPG أو PNG أو WebP بحجم أقل من ١٠ ميغابايت.";
    return;
  }
  if (!window.confirm(`هل تريدون إضافة «${name}» إلى قائمة المتجر المشتركة؟`)) return;

  const submitButton = adminProductForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  adminCatalogStatus.textContent = "جارٍ رفع صورة المنتج...";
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
    showToast(`أُضيف «${name}» إلى المتجر.`, "success");
  } catch (error) {
    console.error("تعذرت إضافة المنتج:", error);
    adminCatalogStatus.textContent = "تعذرت إضافة المنتج. تحققوا من الاتصال وإعدادات قاعدة البيانات ثم حاولوا مجدداً.";
    if (imagePath) {
      try {
        const { error: cleanupError } = await supabaseClient.storage.from("hijazi-products").remove([imagePath]);
        if (cleanupError) console.error("تعذر حذف صورة المنتج غير المستخدمة:", cleanupError);
      } catch (cleanupError) {
        console.error("تعذر حذف صورة المنتج غير المستخدمة:", cleanupError);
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
    adminCatalogStatus.textContent = "أدخلوا اسم المنتج ووصفه قبل الإضافة.";
    return;
  }
  if (!imageFile || !["image/jpeg", "image/png", "image/webp"].includes(imageFile.type) || imageFile.size > 10 * 1024 * 1024) {
    adminCatalogStatus.textContent = "اختاروا صورة JPG أو PNG أو WebP بحجم أقل من ١٠ ميغابايت.";
    return;
  }
  if (!window.confirm(`هل تريدون إضافة «${name}» إلى قائمة المتجر في هذا المتصفح؟ لن تظهر التغييرات على الأجهزة الأخرى.`)) return;

  const submitButton = adminProductForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  adminCatalogStatus.textContent = "جارٍ حفظ المنتج في هذا المتصفح...";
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
    showToast(`أُضيف «${name}» إلى قائمة هذا المتصفح.`, "success");
  } catch (error) {
    PRODUCTS = previousProducts;
    console.error("تعذر حفظ المنتج محلياً:", error);
    adminCatalogStatus.textContent = "تعذر حفظ المنتج في هذا المتصفح. تحققوا من مساحة التخزين وحاولوا مجدداً.";
    if (imageStored) {
      try {
        await removeLocalImage(imageId);
      } catch (cleanupError) {
        console.error("تعذر حذف صورة المنتج التي لم تُحفظ:", cleanupError);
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
  if (!product || !window.confirm(`هل تريدون إزالة «${product.name}» من قائمة المتجر المشتركة؟`)) return;
  adminCatalogStatus.textContent = `جارٍ إزالة «${product.name}»...`;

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
          console.error("أُزيل المنتج، لكن تعذر حذف صورته:", cleanupError);
          photoCleanupFailed = true;
        }
      } catch (cleanupError) {
        console.error("أُزيل المنتج، لكن تعذر حذف صورته:", cleanupError);
        photoCleanupFailed = true;
      }
    }
    await refreshAdminProducts();
    showToast(photoCleanupFailed ? "أُزيل المنتج، لكن تعذر حذف صورته." : `أُزيل «${product.name}» من المتجر.`, photoCleanupFailed ? "error" : "success");
  } catch (error) {
    console.error("تعذرت إزالة المنتج:", error);
    adminCatalogStatus.textContent = "تعذرت إزالة المنتج. تحققوا من الاتصال وحاولوا مجدداً.";
  }
}

async function removeLocalProduct(productId) {
  if (localCatalogError) return;
  const product = PRODUCTS.find((entry) => String(entry.id) === String(productId));
  if (!product || !window.confirm(`هل تريدون إزالة «${product.name}» من قائمة هذا المتصفح؟ لن تتأثر الأجهزة الأخرى.`)) return;

  const previousProducts = PRODUCTS;
  PRODUCTS = PRODUCTS.filter((entry) => String(entry.id) !== String(productId));
  try {
    saveLocalCatalog();
  } catch (error) {
    PRODUCTS = previousProducts;
    console.error("تعذر تحديث قائمة المنتجات المحلية:", error);
    adminCatalogStatus.textContent = "تعذرت إزالة المنتج من قائمة هذا المتصفح. تحققوا من مساحة التخزين وحاولوا مجدداً.";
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
      console.error("أُزيل المنتج، لكن تعذر حذف صورته المحفوظة:", error);
      adminCatalogStatus.textContent = "أُزيل المنتج، لكن تعذر حذف صورته المحفوظة من هذا المتصفح.";
    }
  }
  showToast(`أُزيل «${product.name}» من قائمة هذا المتصفح.`, "success");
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
    adminStatus.textContent = "جارٍ تسجيل الدخول...";
    try {
      const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: document.getElementById("adminEmail").value.trim(),
        password: document.getElementById("adminPassword").value
      });
      if (error) throw error;
      await verifyAdmin(data.user);
    } catch (error) {
      console.error("تعذر تسجيل دخول المدير أو التحقق من صلاحيته:", error);
      adminStatus.textContent = "تعذر تسجيل الدخول أو التحقق من صلاحية المدير. تحققوا من بيانات الدخول وحاولوا مجدداً.";
    }
  });
  adminSignOutBtn.addEventListener("click", async () => {
    try {
      const { error } = await supabaseClient.auth.signOut();
      if (error) throw error;
      adminUser = null;
      adminLoginForm.hidden = false;
      adminSignedIn.hidden = true;
      adminStatus.textContent = "تم تسجيل الخروج.";
    } catch (error) {
      console.error("تعذر تسجيل خروج المدير:", error);
      adminCatalogStatus.textContent = "تعذر تسجيل الخروج. تحققوا من الاتصال وحاولوا مجدداً.";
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
      localCatalogError = "تعذر تحميل قائمة المنتجات المحفوظة.";
      console.error("تعذر تحميل قائمة المنتجات المحلية:", error);
      showToast("تعذر تحميل قائمة المنتجات المحفوظة. أُوقفت إدارة المنتجات مؤقتاً.", "error");
    }
  }
  loadShoppingList();
  renderProducts();
  updateListUI();
});
