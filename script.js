(() => {
  "use strict";

  const STORAGE_LISTINGS = "campustrade-listings-v1";
  const STORAGE_FAVOURITES = "campustrade-favourites-v1";
  const STORAGE_VERIFIED = "campustrade-verified-demo-v1";
  const verifyButton = document.getElementById("verify-open");
  const demoListings = [
    { id: "demo-1", title: "Calculus: Early Transcendentals", category: "Textbooks", price: 65, description: "8th edition, clean pages and a few helpful notes.", seller: "Maya", icon: "📘", sample: true, posted: 12 },
    { id: "demo-2", title: "Desk lamp", category: "Furniture", price: 18, description: "Warm light, adjustable neck. Great for late study nights.", seller: "Noah", icon: "💡", sample: true, posted: 11 },
    { id: "demo-3", title: "Wireless headphones", category: "Electronics", price: 42, description: "Bluetooth over-ear headphones, battery still going strong.", seller: "Sophie", icon: "🎧", sample: true, posted: 10 },
    { id: "demo-4", title: "StFX hoodie · size M", category: "Clothing", price: 30, description: "Classic navy hoodie in good condition. Go X!", seller: "Liam", icon: "👕", sample: true, posted: 9 },
    { id: "demo-5", title: "French press & mugs", category: "Campus life", price: 16, description: "Press plus two ceramic mugs. Ready for a new kitchen.", seller: "Ava", icon: "☕", sample: true, posted: 8 },
    { id: "demo-6", title: "Introduction to Psychology", category: "Textbooks", price: 48, description: "Like-new 5th Canadian edition. No highlighting.", seller: "Ethan", icon: "📗", sample: true, posted: 7 },
    { id: "demo-7", title: "Compact Bluetooth speaker", category: "Electronics", price: 25, description: "Small but mighty sound. Includes USB charging cable.", seller: "Isla", icon: "🔊", sample: true, posted: 6 },
    { id: "demo-8", title: "Mini fridge", category: "Furniture", price: 75, description: "Works well and fits under a dorm desk. Pickup in town.", seller: "Jack", icon: "🧊", sample: true, posted: 5 },
    { id: "demo-9", title: "Rain jacket · size S", category: "Clothing", price: 35, description: "Lightweight, waterproof, and ready for Nova Scotia weather.", seller: "Chloe", icon: "🧥", sample: true, posted: 4 },
    { id: "demo-10", title: "Reusable coffee tumbler", category: "Campus life", price: 12, description: "Insulated stainless steel tumbler with a secure lid.", seller: "Owen", icon: "🥤", sample: true, posted: 3 },
    { id: "demo-11", title: "Microeconomics textbook", category: "Textbooks", price: 55, description: "Canadian 10th edition, some highlighting, no missing pages.", seller: "Grace", icon: "📙", sample: true, posted: 2 },
    { id: "demo-12", title: "USB-C desk charger", category: "Electronics", price: 20, description: "Dual-port charger with cable. Handy for a busy desk.", seller: "Finn", icon: "🔌", sample: true, posted: 1 }
  ];

  const grid = document.getElementById("listing-grid");
  const searchInput = document.getElementById("search-input");
  const sortSelect = document.getElementById("sort-select");
  const resultsCount = document.getElementById("results-count");
  const emptyState = document.getElementById("empty-state");
  const savedCount = document.getElementById("saved-count");
  const listingDialog = document.getElementById("listing-dialog");
  const verifyDialog = document.getElementById("verify-dialog");
  const contactDialog = document.getElementById("contact-dialog");
  const listingForm = document.getElementById("listing-form");
  const toast = document.getElementById("toast");
  let activeCategory = "All";
  let showFavourites = false;
  let activeContactListing = null;
  let toastTimer;

  function readStored(key, fallback, validate) {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return fallback;
      const parsed = JSON.parse(raw);
      if (!validate(parsed)) throw new Error("Stored data has an invalid format.");
      return parsed;
    } catch (error) {
      showToast(`Could not load saved marketplace data: ${error.message}`, true);
      return fallback;
    }
  }

  let listings = readStored(STORAGE_LISTINGS, demoListings, value =>
    Array.isArray(value) && value.every(item => item && typeof item.id === "string" && typeof item.title === "string" && Number.isFinite(item.price))
  );
  let favourites = readStored(STORAGE_FAVOURITES, [], value =>
    Array.isArray(value) && value.every(id => typeof id === "string")
  );
  let simulatedVerification = readStored(STORAGE_VERIFIED, false, value =>
    value === false || (value && value.simulated === true)
  );

  function showToast(message, isError = false) {
    toast.textContent = message;
    toast.classList.toggle("error", isError);
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 3600);
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function persist(key, value, onSuccess) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      if (onSuccess) onSuccess();
      return true;
    } catch (error) {
      showToast(`Could not save your changes in this browser: ${error.message}`, true);
      return false;
    }
  }

  function formatPrice(price) {
    return `CA$${new Intl.NumberFormat("en-CA", { maximumFractionDigits: 2 }).format(price)}`;
  }

  function renderVerificationStatus() {
    verifyButton.innerHTML = simulatedVerification
      ? '<span aria-hidden="true">✓</span> Demo badge active'
      : '<span aria-hidden="true">✦</span> Student verification';
    verifyButton.classList.toggle("is-verified", simulatedVerification);
    verifyButton.setAttribute("aria-label", simulatedVerification
      ? "Student verification simulated; open demo verification details"
      : "Open simulated student verification");
  }

  function categoryIcon(category) {
    return { Textbooks: "📚", Electronics: "⌁", Furniture: "⌂", Clothing: "✳", "Campus life": "☕", Other: "✦" }[category] || "✦";
  }

  function renderListings() {
    const term = searchInput.value.trim().toLocaleLowerCase();
    let filtered = listings.filter(item => {
      const matchesCategory = activeCategory === "All" || item.category === activeCategory;
      const matchesSearch = !term || `${item.title} ${item.description} ${item.category} ${item.seller}`.toLocaleLowerCase().includes(term);
      const matchesSaved = !showFavourites || favourites.includes(item.id);
      return matchesCategory && matchesSearch && matchesSaved;
    });

    if (sortSelect.value === "price-low") filtered.sort((a, b) => a.price - b.price);
    else if (sortSelect.value === "price-high") filtered.sort((a, b) => b.price - a.price);
    else filtered.sort((a, b) => (b.posted || 0) - (a.posted || 0));

    grid.innerHTML = filtered.map((item, index) => {
      const safeId = escapeHtml(item.id);
      const isSaved = favourites.includes(item.id);
      const icon = escapeHtml(item.icon || categoryIcon(item.category));
      const title = escapeHtml(item.title);
      const category = escapeHtml(item.category);
      const description = escapeHtml(item.description);
      const seller = escapeHtml(item.seller);
      const price = formatPrice(item.price);
      return `<article class="listing-card">
        <div class="listing-art art-tone-${index % 6}">
          <span class="listing-tag">${category}</span>
          ${item.sample ? '<span class="listing-badge">SAMPLE</span>' : '<span class="listing-badge" style="background:#e8f4fc;color:#3179b9">DEMO LISTING</span>'}
          <span class="art-emoji ${icon.length > 3 ? "long" : ""}" aria-hidden="true">${icon}</span>
          <button class="favorite-button ${isSaved ? "saved" : ""}" type="button" data-favourite="${safeId}" aria-label="${isSaved ? "Remove from" : "Add to"} saved items" aria-pressed="${isSaved}">${isSaved ? "♥" : "♡"}</button>
        </div>
        <div class="listing-body">
          <div class="listing-category">${category}</div>
          <h3 class="listing-title">${title}</h3>
          <div class="listing-description">${description}</div>
          <div class="listing-meta"><div><div class="listing-price">${price}</div><div class="listing-location">📍 Antigonish · simulated</div></div><div class="listing-seller"><strong>${seller}</strong>Seller · demo</div></div>
          <div class="listing-card-actions"><button class="contact-button" type="button" data-contact="${safeId}">Contact seller <span aria-hidden="true">→</span> <span class="simulated-word">(simulated)</span></button></div>
        </div>
      </article>`;
    }).join("");

    resultsCount.textContent = `${filtered.length} ${filtered.length === 1 ? "item" : "items"}`;
    emptyState.hidden = filtered.length !== 0;
    grid.hidden = filtered.length === 0;
    savedCount.textContent = String(favourites.length);
    document.getElementById("all-count").textContent = String(listings.length);
  }

  function openDialog(dialog) {
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }

  function closeDialog(dialog) {
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }

  document.querySelectorAll(".dialog-close, .dialog-cancel").forEach(button => {
    button.addEventListener("click", () => closeDialog(button.closest("dialog")));
  });

  document.querySelectorAll("#create-listing, #header-create, #hero-create, #empty-create").forEach(button => {
    button.addEventListener("click", () => {
      document.getElementById("primary-nav").classList.remove("open");
      document.getElementById("menu-toggle").setAttribute("aria-expanded", "false");
      listingForm.reset();
      openDialog(listingDialog);
    });
  });

  document.getElementById("verify-open").addEventListener("click", () => {
    document.getElementById("primary-nav").classList.remove("open");
    openDialog(verifyDialog);
  });

  document.getElementById("simulate-verify").addEventListener("click", () => {
    if (persist(STORAGE_VERIFIED, { simulated: true })) {
      simulatedVerification = true;
      renderVerificationStatus();
      closeDialog(verifyDialog);
      showToast("Demo student badge enabled in this browser. No real verification was performed.");
    }
  });

  listingForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!listingForm.reportValidity()) return;
    const formData = new FormData(listingForm);
    const price = Number(formData.get("price"));
    if (!Number.isFinite(price) || price < 0) {
      showToast("Enter a valid price in Canadian dollars.", true);
      return;
    }
    const item = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title: String(formData.get("title")).trim(),
      category: String(formData.get("category")),
      price,
      description: String(formData.get("description")).trim(),
      seller: String(formData.get("seller")).trim(),
      icon: categoryIcon(String(formData.get("category"))),
      sample: false,
      posted: Date.now()
    };
    if (!item.title || !item.description || !item.seller) {
      showToast("Please complete each listing field.", true);
      return;
    }
    const updatedListings = [...listings, item];
    if (!persist(STORAGE_LISTINGS, updatedListings)) return;
    listings = updatedListings;
    activeCategory = "All";
    showFavourites = false;
    searchInput.value = "";
    document.querySelectorAll(".category-chip[data-category]").forEach(chip => chip.classList.toggle("active", chip.dataset.category === "All"));
    document.getElementById("favourites-filter").classList.remove("active");
    closeDialog(listingDialog);
    renderListings();
    showToast("Demo listing saved in this browser. It is not published to a real marketplace.");
    document.getElementById("marketplace").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("category-filters").addEventListener("click", event => {
    const categoryButton = event.target.closest("[data-category]");
    if (!categoryButton) return;
    activeCategory = categoryButton.dataset.category;
    showFavourites = false;
    document.querySelectorAll(".category-chip[data-category]").forEach(chip => chip.classList.toggle("active", chip === categoryButton));
    document.getElementById("favourites-filter").classList.remove("active");
    renderListings();
  });

  document.getElementById("favourites-filter").addEventListener("click", event => {
    showFavourites = !showFavourites;
    event.currentTarget.classList.toggle("active", showFavourites);
    event.currentTarget.setAttribute("aria-pressed", String(showFavourites));
    renderListings();
  });

  grid.addEventListener("click", event => {
    const favouriteButton = event.target.closest("[data-favourite]");
    if (favouriteButton) {
      const id = favouriteButton.dataset.favourite;
      const nextFavourites = favourites.includes(id) ? favourites.filter(saved => saved !== id) : [...favourites, id];
      if (persist(STORAGE_FAVOURITES, nextFavourites)) {
        favourites = nextFavourites;
        renderListings();
      }
      return;
    }
    const contactButton = event.target.closest("[data-contact]");
    if (contactButton) {
      activeContactListing = listings.find(item => item.id === contactButton.dataset.contact);
      if (!activeContactListing) return;
      document.getElementById("contact-dialog-title").textContent = `Contact ${activeContactListing.seller}`;
      document.getElementById("contact-item").innerHTML = `${escapeHtml(activeContactListing.title)} <small> · ${formatPrice(activeContactListing.price)} CAD · simulated listing</small>`;
      document.getElementById("message-thread").innerHTML = "";
      document.getElementById("contact-form").reset();
      openDialog(contactDialog);
    }
  });

  document.getElementById("contact-form").addEventListener("submit", event => {
    event.preventDefault();
    const message = document.getElementById("contact-message");
    if (!message.reportValidity()) return;
    const bubble = document.createElement("div");
    bubble.className = "message-bubble";
    bubble.textContent = message.value.trim();
    const timestamp = document.createElement("small");
    timestamp.textContent = "Simulated · not sent";
    bubble.append(timestamp);
    document.getElementById("message-thread").append(bubble);
    message.value = "";
    showToast("Demo message added to this screen only. Nothing was sent.");
  });

  searchInput.addEventListener("input", renderListings);
  sortSelect.addEventListener("change", renderListings);
  document.addEventListener("keydown", event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      searchInput.focus();
    }
    if (event.key === "Escape") document.getElementById("primary-nav").classList.remove("open");
  });

  const menuToggle = document.getElementById("menu-toggle");
  menuToggle.addEventListener("click", () => {
    const isOpen = document.getElementById("primary-nav").classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  document.querySelectorAll("#primary-nav a").forEach(link => link.addEventListener("click", () => {
    document.getElementById("primary-nav").classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));

  const buyersSlider = document.getElementById("buyers-slider");
  const sellersSlider = document.getElementById("sellers-slider");
  function updateNetworkModel() {
    const buyers = Number(buyersSlider.value);
    const sellers = Number(sellersSlider.value);
    document.getElementById("buyers-output").textContent = buyers.toLocaleString("en-CA");
    document.getElementById("sellers-output").textContent = sellers.toLocaleString("en-CA");
    const buyerValue = Math.round(10 + 90 * sellers / (sellers + 250));
    const sellerValue = Math.round(10 + 90 * buyers / (buyers + 250));
    document.getElementById("buyer-value").textContent = String(buyerValue);
    document.getElementById("seller-value").textContent = String(sellerValue);
    document.getElementById("buyer-value-bar").style.width = `${buyerValue}%`;
    document.getElementById("seller-value-bar").style.width = `${sellerValue}%`;
    buyersSlider.style.setProperty("--range-progress", `${buyers / 10}%`);
    sellersSlider.style.setProperty("--range-progress", `${sellers / 10}%`);
  }
  buyersSlider.addEventListener("input", updateNetworkModel);
  sellersSlider.addEventListener("input", updateNetworkModel);

  renderListings();
  renderVerificationStatus();
  updateNetworkModel();
})();
