const ASSET = "assets/";

const restaurants = [
  {
    id: "biryani-bureau",
    name: "Biryani Bureau",
    cuisine: "Hyderabadi Biryani, Mughlai",
    rating: 4.5,
    time: 27,
    priceForTwo: 420,
    offer: "₹100 off above ₹599",
    distance: 2.1,
    image: "food-biryani.png",
    tags: ["biryani", "spicy", "offers", "family"],
    isVeg: false,
    dishes: [
      {
        id: "bb-chicken-biryani",
        name: "Nizam Chicken Biryani",
        category: "Main Course",
        price: 289,
        veg: false,
        rating: 4.8,
        image: "food-biryani.png",
        tags: ["biryani", "spicy", "family"],
        description: "Dum-cooked basmati rice with saffron, fried onions and tender chicken.",
        recommended: true,
      },
      {
        id: "bb-paneer-biryani",
        name: "Paneer Dum Biryani",
        category: "Main Course",
        price: 249,
        veg: true,
        rating: 4.6,
        image: "food-biryani.png",
        tags: ["biryani", "family"],
        description: "Slow-cooked paneer biryani with mint raita and a fragrant masala base.",
        recommended: true,
      },
      {
        id: "bb-galouti-kebab",
        name: "Galouti Kebab",
        category: "Starters",
        price: 219,
        veg: false,
        rating: 4.5,
        image: "food-starter.png",
        tags: ["spicy", "snacks", "starter"],
        description: "Silky kebabs with warm spices, served with onion laccha and chutney.",
      },
      {
        id: "bb-shahi-tukda",
        name: "Shahi Tukda",
        category: "Desserts",
        price: 149,
        veg: true,
        rating: 4.4,
        image: "food-dessert.png",
        tags: ["dessert"],
        description: "Crisp bread, rabri, pistachio and a whisper of cardamom.",
      },
      {
        id: "bb-masala-chaas",
        name: "Masala Chaas",
        category: "Beverages",
        price: 79,
        veg: true,
        rating: 4.2,
        image: "food-beverage.png",
        tags: ["beverage"],
        description: "Cooling buttermilk with cumin, coriander and black salt.",
      },
    ],
  },
  {
    id: "slice-society",
    name: "Slice Society Pizza",
    cuisine: "Pizza, Italian",
    rating: 4.3,
    time: 30,
    priceForTwo: 390,
    offer: "50% on selected pizzas",
    distance: 2.8,
    image: "food-pizza.png",
    tags: ["pizza", "offers", "family"],
    isVeg: false,
    dishes: [
      {
        id: "ss-margherita",
        name: "Classic Margherita",
        category: "Main Course",
        price: 229,
        veg: true,
        rating: 4.4,
        image: "food-pizza.png",
        tags: ["pizza"],
        description: "Fresh basil, mozzarella and house tomato sauce on a crisp base.",
        recommended: true,
      },
      {
        id: "ss-pepperoni",
        name: "Spicy Pepperoni",
        category: "Main Course",
        price: 299,
        veg: false,
        rating: 4.5,
        image: "food-pizza.png",
        tags: ["pizza", "spicy"],
        description: "Pepperoni, chilli oil, mozzarella and charred crust.",
        recommended: true,
      },
      {
        id: "ss-farmhouse",
        name: "Farmhouse Garden Pizza",
        category: "Main Course",
        price: 279,
        veg: true,
        rating: 4.2,
        image: "food-pizza.png",
        tags: ["pizza", "healthy"],
        description: "Bell peppers, onion, corn, olives and a lighter cheese blend.",
      },
      {
        id: "ss-garlic-bites",
        name: "Garlic Dough Bites",
        category: "Starters",
        price: 129,
        veg: true,
        rating: 4.1,
        image: "food-starter.png",
        tags: ["snacks", "starter"],
        description: "Soft dough bites tossed in garlic butter with marinara dip.",
      },
      {
        id: "ss-tiramisu",
        name: "Tiramisu Cup",
        category: "Desserts",
        price: 159,
        veg: true,
        rating: 4.3,
        image: "food-dessert.png",
        tags: ["dessert"],
        description: "Coffee-soaked sponge layered with mascarpone cream.",
      },
    ],
  },
  {
    id: "burger-forge",
    name: "Burger Forge",
    cuisine: "Burgers, American",
    rating: 4.1,
    time: 23,
    priceForTwo: 260,
    offer: "ZOOP50 eligible",
    distance: 1.6,
    image: "food-burger.png",
    tags: ["burger", "fast", "snacks", "spicy"],
    isVeg: false,
    dishes: [
      {
        id: "bf-smash-burger",
        name: "Classic Smash Burger",
        category: "Main Course",
        price: 199,
        veg: false,
        rating: 4.4,
        image: "food-burger.png",
        tags: ["burger", "snacks"],
        description: "Smashed patty, cheddar, house sauce and toasted brioche.",
        recommended: true,
      },
      {
        id: "bf-veg-stack",
        name: "Spicy Veg Stack",
        category: "Main Course",
        price: 179,
        veg: true,
        rating: 4.1,
        image: "food-burger.png",
        tags: ["burger", "spicy", "snacks"],
        description: "Crisp veggie patty, jalapeno relish, cheese and lettuce.",
      },
      {
        id: "bf-cheese-fries",
        name: "Loaded Cheese Fries",
        category: "Starters",
        price: 139,
        veg: true,
        rating: 4.0,
        image: "food-starter.png",
        tags: ["snacks", "starter"],
        description: "Golden fries with cheese sauce, herbs and crunchy onions.",
      },
      {
        id: "bf-brownie-shake",
        name: "Brownie Shake",
        category: "Beverages",
        price: 149,
        veg: true,
        rating: 4.2,
        image: "food-beverage.png",
        tags: ["dessert", "beverage"],
        description: "Thick chocolate shake with brownie crumbs.",
      },
      {
        id: "bf-slider-box",
        name: "Mini Slider Box",
        category: "Starters",
        price: 239,
        veg: false,
        rating: 4.3,
        image: "food-burger.png",
        tags: ["snacks", "family"],
        description: "Three mini sliders made for sharing.",
        recommended: true,
      },
    ],
  },
  {
    id: "dakshin-dosa",
    name: "Dakshin Dosa House",
    cuisine: "South Indian, Filter Coffee",
    rating: 4.6,
    time: 22,
    priceForTwo: 220,
    offer: "Free idli above ₹299",
    distance: 1.2,
    image: "food-dosa.png",
    tags: ["south indian", "pure veg", "fast", "under 250", "healthy"],
    isVeg: true,
    dishes: [
      {
        id: "dd-masala-dosa",
        name: "Mysore Masala Dosa",
        category: "Main Course",
        price: 149,
        veg: true,
        rating: 4.7,
        image: "food-dosa.png",
        tags: ["south indian", "spicy"],
        description: "Crisp dosa with red chutney, potato masala and coconut chutney.",
        recommended: true,
      },
      {
        id: "dd-podi-idli",
        name: "Ghee Podi Idli",
        category: "Starters",
        price: 129,
        veg: true,
        rating: 4.5,
        image: "food-dosa.png",
        tags: ["south indian", "healthy", "snacks", "starter"],
        description: "Soft idlis tossed in podi and a measured drizzle of ghee.",
      },
      {
        id: "dd-medu-vada",
        name: "Medu Vada",
        category: "Starters",
        price: 119,
        veg: true,
        rating: 4.3,
        image: "food-starter.png",
        tags: ["south indian", "snacks", "starter"],
        description: "Crisp lentil vadas with sambar and coconut chutney.",
      },
      {
        id: "dd-rava-dosa",
        name: "Rava Onion Dosa",
        category: "Main Course",
        price: 169,
        veg: true,
        rating: 4.4,
        image: "food-dosa.png",
        tags: ["south indian"],
        description: "Lacy rava dosa with onion, green chilli and chutneys.",
        recommended: true,
      },
      {
        id: "dd-filter-coffee",
        name: "Filter Coffee",
        category: "Beverages",
        price: 79,
        veg: true,
        rating: 4.6,
        image: "food-beverage.png",
        tags: ["beverage"],
        description: "Strong decoction coffee with frothy milk.",
      },
    ],
  },
  {
    id: "wok-street",
    name: "Wok Street",
    cuisine: "Chinese, Asian",
    rating: 4.2,
    time: 28,
    priceForTwo: 310,
    offer: "Flat ₹50 above ₹299",
    distance: 2.5,
    image: "food-noodles.png",
    tags: ["chinese", "spicy", "fast", "offers"],
    isVeg: false,
    dishes: [
      {
        id: "ws-chilli-noodles",
        name: "Chilli Garlic Noodles",
        category: "Main Course",
        price: 219,
        veg: true,
        rating: 4.2,
        image: "food-noodles.png",
        tags: ["chinese", "spicy"],
        description: "Wok-tossed noodles with garlic, chilli oil and crunchy vegetables.",
        recommended: true,
      },
      {
        id: "ws-chicken-hakka",
        name: "Chicken Hakka Noodles",
        category: "Main Course",
        price: 249,
        veg: false,
        rating: 4.3,
        image: "food-noodles.png",
        tags: ["chinese"],
        description: "Classic hakka noodles with tender chicken and scallions.",
      },
      {
        id: "ws-kung-pao-paneer",
        name: "Kung Pao Paneer",
        category: "Main Course",
        price: 259,
        veg: true,
        rating: 4.1,
        image: "food-noodles.png",
        tags: ["chinese", "spicy"],
        description: "Paneer, peppers and peanuts in a glossy kung pao sauce.",
        recommended: true,
      },
      {
        id: "ws-crispy-corn",
        name: "Crispy Corn",
        category: "Starters",
        price: 159,
        veg: true,
        rating: 4.0,
        image: "food-starter.png",
        tags: ["starter", "snacks"],
        description: "Crunchy corn tossed with spring onion and pepper.",
      },
      {
        id: "ws-honey-noodles",
        name: "Honey Noodles",
        category: "Desserts",
        price: 139,
        veg: true,
        rating: 4.1,
        image: "food-dessert.png",
        tags: ["dessert"],
        description: "Crisp noodles with honey, sesame and vanilla ice cream.",
      },
    ],
  },
  {
    id: "marathi-mejwani",
    name: "Marathi Mejwani",
    cuisine: "Maharashtrian, Thali",
    rating: 4.7,
    time: 32,
    priceForTwo: 340,
    offer: "₹100 off family thalis",
    distance: 3.4,
    image: "food-thali.png",
    tags: ["maharashtrian", "family", "offers", "spicy"],
    isVeg: false,
    dishes: [
      {
        id: "mm-puran-poli-thali",
        name: "Puran Poli Thali",
        category: "Main Course",
        price: 299,
        veg: true,
        rating: 4.8,
        image: "food-thali.png",
        tags: ["maharashtrian", "family"],
        description: "Puran poli, batata bhaji, aamti, rice and house pickle.",
        recommended: true,
      },
      {
        id: "mm-misal-pav",
        name: "Kolhapuri Misal Pav",
        category: "Main Course",
        price: 149,
        veg: true,
        rating: 4.5,
        image: "food-thali.png",
        tags: ["maharashtrian", "spicy", "snacks"],
        description: "Fiery misal with farsan, onion, lemon and soft pav.",
      },
      {
        id: "mm-kothimbir-vadi",
        name: "Kothimbir Vadi",
        category: "Starters",
        price: 129,
        veg: true,
        rating: 4.2,
        image: "food-starter.png",
        tags: ["maharashtrian", "starter", "snacks"],
        description: "Steamed and crisp coriander fritters with green chutney.",
      },
      {
        id: "mm-chicken-rassa",
        name: "Chicken Rassa Plate",
        category: "Main Course",
        price: 329,
        veg: false,
        rating: 4.6,
        image: "food-thali.png",
        tags: ["maharashtrian", "spicy", "family"],
        description: "Chicken rassa, bhakri, rice and sliced onion.",
        recommended: true,
      },
      {
        id: "mm-solkadhi",
        name: "Solkadhi",
        category: "Beverages",
        price: 89,
        veg: true,
        rating: 4.4,
        image: "food-beverage.png",
        tags: ["beverage", "healthy"],
        description: "Kokum and coconut cooler with a light garlic finish.",
      },
    ],
  },
  {
    id: "sweet-street",
    name: "Sweet Street Desserts",
    cuisine: "Desserts, Ice Cream",
    rating: 4.4,
    time: 20,
    priceForTwo: 180,
    offer: "Dessert duo at ₹249",
    distance: 1.8,
    image: "food-dessert.png",
    tags: ["dessert", "fast", "under 250", "offers"],
    isVeg: true,
    dishes: [
      {
        id: "sw-belgian-cake",
        name: "Belgian Chocolate Cake",
        category: "Desserts",
        price: 179,
        veg: true,
        rating: 4.6,
        image: "food-dessert.png",
        tags: ["dessert"],
        description: "Rich chocolate cake with ganache and a soft crumb.",
        recommended: true,
      },
      {
        id: "sw-gulab-cheesecake",
        name: "Gulab Jamun Cheesecake",
        category: "Desserts",
        price: 159,
        veg: true,
        rating: 4.5,
        image: "food-dessert.png",
        tags: ["dessert"],
        description: "Cheesecake jar layered with gulab jamun and saffron cream.",
        recommended: true,
      },
      {
        id: "sw-kulfi-jar",
        name: "Mango Kulfi Jar",
        category: "Desserts",
        price: 119,
        veg: true,
        rating: 4.3,
        image: "food-dessert.png",
        tags: ["dessert"],
        description: "Mango kulfi with nuts and cardamom.",
      },
      {
        id: "sw-waffle-bites",
        name: "Waffle Bites",
        category: "Desserts",
        price: 189,
        veg: true,
        rating: 4.1,
        image: "food-dessert.png",
        tags: ["dessert", "snacks"],
        description: "Mini waffles with chocolate sauce and berry compote.",
      },
      {
        id: "sw-cold-coffee",
        name: "Cold Coffee Float",
        category: "Beverages",
        price: 139,
        veg: true,
        rating: 4.2,
        image: "food-beverage.png",
        tags: ["beverage", "dessert"],
        description: "Cold coffee topped with vanilla ice cream.",
      },
    ],
  },
  {
    id: "bowl-balance",
    name: "Bowl Balance",
    cuisine: "Healthy Bowls, Salads",
    rating: 4.5,
    time: 26,
    priceForTwo: 290,
    offer: "HEALTHY20 on healthy bowls",
    distance: 2.2,
    image: "food-healthy.png",
    tags: ["healthy", "offers", "under 250"],
    isVeg: false,
    dishes: [
      {
        id: "bl-protein-bowl",
        name: "Protein Power Bowl",
        category: "Main Course",
        price: 249,
        veg: false,
        rating: 4.6,
        image: "food-healthy.png",
        tags: ["healthy"],
        description: "Grilled chicken, brown rice, greens, chickpeas and lemon dressing.",
        recommended: true,
      },
      {
        id: "bl-paneer-quinoa",
        name: "Paneer Quinoa Bowl",
        category: "Main Course",
        price: 229,
        veg: true,
        rating: 4.4,
        image: "food-healthy.png",
        tags: ["healthy"],
        description: "Paneer tikka, quinoa, cucumber, sprouts and mint yogurt.",
        recommended: true,
      },
      {
        id: "bl-sprout-chaat",
        name: "Sprout Chaat",
        category: "Starters",
        price: 129,
        veg: true,
        rating: 4.1,
        image: "food-healthy.png",
        tags: ["healthy", "spicy", "snacks", "starter"],
        description: "Moong sprouts, tomato, onion, chilli and tamarind.",
      },
      {
        id: "bl-millet-khichdi",
        name: "Millet Khichdi",
        category: "Main Course",
        price: 199,
        veg: true,
        rating: 4.3,
        image: "food-healthy.png",
        tags: ["healthy"],
        description: "Foxtail millet, lentils and vegetables cooked gently.",
      },
      {
        id: "bl-coconut-water",
        name: "Tender Coconut Water",
        category: "Beverages",
        price: 79,
        veg: true,
        rating: 4.0,
        image: "food-beverage.png",
        tags: ["healthy", "beverage"],
        description: "Naturally sweet coconut water, chilled.",
      },
    ],
  },
];

const filters = [
  "Fast Delivery",
  "Rating 4.0+",
  "Under ₹250",
  "Pure Veg",
  "Healthy",
  "Offers",
  "Spicy",
  "Desserts",
];

const services = [
  {
    title: "Food Delivery",
    copy: "Browse the full Zoop feed.",
    icon: "delivery",
    action: "all",
  },
  {
    title: "Quick Snacks",
    copy: "Small bites, ready fast.",
    icon: "snacks",
    action: "snacks",
  },
  {
    title: "Family Meals",
    copy: "Big portions and shared plates.",
    icon: "family",
    action: "family",
  },
  {
    title: "Healthy Picks",
    copy: "Balanced meals for today.",
    icon: "healthy",
    action: "healthy",
  },
  {
    title: "Late Night Cravings",
    copy: "Spicy, filling and fast.",
    icon: "night",
    action: "late",
  },
];

const serviceIcons = {
  delivery: `
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M15 18h18l3 20H12l3-20Z"></path>
      <path d="M18 18c0-5 2.8-8 6-8s6 3 6 8"></path>
      <path d="M19 28h10"></path>
      <path d="M19 34h7"></path>
    </svg>
  `,
  snacks: `
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M14 19h20l-2 20H16l-2-20Z"></path>
      <path d="M17 19l-2-10"></path>
      <path d="M24 19V8"></path>
      <path d="M31 19l2-10"></path>
      <path d="M18 27h12"></path>
    </svg>
  `,
  family: `
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M24 13a6 6 0 1 0 0 12 6 6 0 0 0 0-12Z"></path>
      <path d="M12 17a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z"></path>
      <path d="M36 17a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z"></path>
      <path d="M14 39c1.7-5.5 5-8 10-8s8.3 2.5 10 8"></path>
      <path d="M5 37c1-4 3.4-6 7-6 1.7 0 3.1.4 4.2 1.2"></path>
      <path d="M31.8 32.2C32.9 31.4 34.3 31 36 31c3.6 0 6 2 7 6"></path>
    </svg>
  `,
  healthy: `
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M11 28c0-11 9-17 26-17 0 17-6 26-17 26-5.2 0-9-3.8-9-9Z"></path>
      <path d="M20 28c4-5 9-8 17-10"></path>
      <path d="M17 35c-3 2-5 4.2-6 7"></path>
    </svg>
  `,
  night: `
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M31 38c-9.4 0-17-7.6-17-17 0-5.2 2.4-9.9 6.1-13-1 8.2 5.4 15.9 13.8 15.9 2.4 0 4.7-.6 6.6-1.7C39.7 31.1 36 38 31 38Z"></path>
      <path d="M36 8l1.1 3.1L40 12l-2.9 1-1.1 3-1-3-3-1 3-1 1-3Z"></path>
    </svg>
  `,
};

const couponRules = [
  {
    code: "ZOOP50",
    title: "50 off above ₹299",
    test: (bill) => bill.subtotal >= 299,
    value: () => 50,
  },
  {
    code: "FREEDEL",
    title: "Free delivery above ₹399",
    test: (bill) => bill.subtotal >= 399,
    value: (bill) => bill.deliveryFee,
  },
  {
    code: "FIRST100",
    title: "100 off above ₹599",
    test: (bill) => bill.subtotal >= 599,
    value: () => 100,
  },
  {
    code: "HEALTHY20",
    title: "20% off healthy items",
    test: (bill) => bill.healthySubtotal > 0,
    value: (bill) => Math.round(bill.healthySubtotal * 0.2),
  },
];

const trackingSteps = [
  ["Order confirmed", "The restaurant has received your order."],
  ["Restaurant preparing", "The kitchen is preparing everything fresh."],
  ["Rider assigned", "A Zoop partner is heading to the restaurant."],
  ["Out for delivery", "Your order is on the way."],
  ["Delivered", "Enjoy your meal."],
];

const state = {
  search: "",
  filters: new Set(),
  favorites: new Set(),
  cart: new Map(),
  currentView: "home",
  currentMenuCategory: "Recommended",
  selectedRestaurantId: null,
  loadingFeed: true,
  location: "Thane, Maharashtra",
  paymentMethod: "UPI",
  deliveryInstructions: "",
  lastOrder: null,
  trackingStep: 0,
  trackingTimer: null,
};

const els = {};

document.addEventListener("DOMContentLoaded", init);

function init() {
  cacheElements();
  renderServices();
  renderFilters();
  renderHome();
  renderCart();
  renderCheckout();
  renderProfile();
  wireEvents();

  setTimeout(() => {
    els.appShell.classList.add("is-ready");
    els.splash.classList.add("is-hidden");
  }, 1050);

  setTimeout(() => {
    state.loadingFeed = false;
    renderHome();
  }, 1450);
}

function cacheElements() {
  els.splash = document.querySelector("#splash");
  els.appShell = document.querySelector("#appShell");
  els.homeButton = document.querySelector("#homeButton");
  els.locationButton = document.querySelector("#locationButton");
  els.locationLabel = document.querySelector("#locationLabel");
  els.locationPopover = document.querySelector("#locationPopover");
  els.searchInput = document.querySelector("#searchInput");
  els.profileButton = document.querySelector("#profileButton");
  els.cartButton = document.querySelector("#cartButton");
  els.cartCount = document.querySelector("#cartCount");
  els.orderNowButton = document.querySelector("#orderNowButton");
  els.healthyShortcutButton = document.querySelector("#healthyShortcutButton");
  els.serviceGrid = document.querySelector("#serviceGrid");
  els.clearFiltersButton = document.querySelector("#clearFiltersButton");
  els.filterRow = document.querySelector("#filterRow");
  els.homeFeed = document.querySelector("#homeFeed");
  els.homeView = document.querySelector("#homeView");
  els.checkoutView = document.querySelector("#checkoutView");
  els.trackingView = document.querySelector("#trackingView");
  els.profileView = document.querySelector("#profileView");
  els.cartBackdrop = document.querySelector("#cartBackdrop");
  els.cartDrawer = document.querySelector("#cartDrawer");
  els.restaurantModal = document.querySelector("#restaurantModal");
  els.confirmModal = document.querySelector("#confirmModal");
  els.cancelOrderButton = document.querySelector("#cancelOrderButton");
  els.confirmOrderButton = document.querySelector("#confirmOrderButton");
  els.toastStack = document.querySelector("#toastStack");
}

function wireEvents() {
  els.homeButton.addEventListener("click", () => setView("home"));
  els.profileButton.addEventListener("click", () => setView("profile"));
  els.cartButton.addEventListener("click", openCart);
  els.orderNowButton.addEventListener("click", () => {
    setView("home");
    document.querySelector("#discoverSection").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  els.healthyShortcutButton.addEventListener("click", () => applyService("healthy"));

  els.searchInput.addEventListener("input", (event) => {
    state.search = event.target.value;
    setView("home", { silent: true });
    renderHome();
  });

  els.locationButton.addEventListener("click", () => {
    const isHidden = els.locationPopover.hidden;
    els.locationPopover.hidden = !isHidden;
    els.locationButton.setAttribute("aria-expanded", String(isHidden));
  });

  els.locationPopover.addEventListener("click", (event) => {
    const button = event.target.closest("[data-location]");
    if (!button) return;
    state.location = button.dataset.location;
    els.locationLabel.textContent = state.location;
    els.locationPopover.hidden = true;
    els.locationButton.setAttribute("aria-expanded", "false");
    showToast(`<strong>${escapeHtml(state.location)}</strong> selected`);
  });

  document.addEventListener("click", (event) => {
    if (!els.locationPopover.hidden && !event.target.closest("#locationButton") && !event.target.closest("#locationPopover")) {
      els.locationPopover.hidden = true;
      els.locationButton.setAttribute("aria-expanded", "false");
    }
  });

  els.serviceGrid.addEventListener("click", (event) => {
    const card = event.target.closest("[data-service]");
    if (!card) return;
    applyService(card.dataset.service);
  });

  els.filterRow.addEventListener("click", (event) => {
    const chip = event.target.closest("[data-filter]");
    if (!chip) return;
    const filter = chip.dataset.filter;
    if (state.filters.has(filter)) {
      state.filters.delete(filter);
    } else {
      state.filters.add(filter);
    }
    setView("home", { silent: true });
    renderFilters();
    renderHome();
  });

  els.clearFiltersButton.addEventListener("click", () => {
    state.search = "";
    state.filters.clear();
    els.searchInput.value = "";
    renderFilters();
    renderHome();
    showToast("Filters cleared");
  });

  els.homeFeed.addEventListener("click", handleFeedClick);
  els.homeFeed.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const card = event.target.closest("[data-open-restaurant]");
    if (!card) return;
    event.preventDefault();
    openRestaurant(card.dataset.openRestaurant);
  });

  els.cartBackdrop.addEventListener("click", closeCart);
  els.cartDrawer.addEventListener("click", handleCartClick);

  els.restaurantModal.addEventListener("click", handleRestaurantModalClick);

  els.checkoutView.addEventListener("click", handleCheckoutClick);
  els.checkoutView.addEventListener("input", (event) => {
    if (event.target.matches("#deliveryInstructions")) {
      state.deliveryInstructions = event.target.value;
    }
  });

  els.profileView.addEventListener("click", handleProfileClick);
  els.trackingView.addEventListener("click", handleTrackingClick);

  els.cancelOrderButton.addEventListener("click", hideConfirmModal);
  els.confirmOrderButton.addEventListener("click", placeOrder);

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (!els.confirmModal.hidden) hideConfirmModal();
    if (!els.restaurantModal.hidden) closeRestaurant();
    if (els.cartDrawer.classList.contains("is-open")) closeCart();
  });
}

function applyService(action) {
  state.search = "";
  state.filters.clear();
  if (action === "snacks") state.search = "snacks";
  if (action === "family") state.search = "family";
  if (action === "healthy") state.filters.add("Healthy");
  if (action === "late") state.search = "spicy";
  els.searchInput.value = state.search;
  setView("home", { silent: true });
  renderFilters();
  renderHome();
  document.querySelector("#discoverSection").scrollIntoView({ behavior: "smooth", block: "start" });
  const service = services.find((item) => item.action === action);
  if (service) showToast(`${service.title} selected`);
}

function handleFeedClick(event) {
  const favorite = event.target.closest("[data-favorite]");
  if (favorite) {
    event.stopPropagation();
    toggleFavorite(favorite.dataset.favorite);
    return;
  }

  const add = event.target.closest("[data-add-dish]");
  if (add) {
    event.stopPropagation();
    addToCart(add.dataset.addDish);
    return;
  }

  const quantity = event.target.closest("[data-quantity]");
  if (quantity) {
    event.stopPropagation();
    updateCartQuantity(quantity.dataset.dishId, Number(quantity.dataset.quantity));
    return;
  }

  const card = event.target.closest("[data-open-restaurant]");
  if (card) openRestaurant(card.dataset.openRestaurant);
}

function handleRestaurantModalClick(event) {
  if (event.target === els.restaurantModal) {
    closeRestaurant();
    return;
  }

  const close = event.target.closest("[data-close-restaurant]");
  if (close) {
    closeRestaurant();
    return;
  }

  const favorite = event.target.closest("[data-favorite]");
  if (favorite) {
    toggleFavorite(favorite.dataset.favorite);
    renderRestaurantModal();
    return;
  }

  const tab = event.target.closest("[data-menu-category]");
  if (tab) {
    state.currentMenuCategory = tab.dataset.menuCategory;
    renderRestaurantModal();
    return;
  }

  const add = event.target.closest("[data-add-dish]");
  if (add) {
    addToCart(add.dataset.addDish);
    renderRestaurantModal();
    return;
  }

  const quantity = event.target.closest("[data-quantity]");
  if (quantity) {
    updateCartQuantity(quantity.dataset.dishId, Number(quantity.dataset.quantity));
    renderRestaurantModal();
  }
}

function handleCartClick(event) {
  const close = event.target.closest("[data-cart-close]");
  if (close) {
    closeCart();
    return;
  }

  const quantity = event.target.closest("[data-quantity]");
  if (quantity) {
    updateCartQuantity(quantity.dataset.dishId, Number(quantity.dataset.quantity));
    return;
  }

  const remove = event.target.closest("[data-remove-dish]");
  if (remove) {
    removeFromCart(remove.dataset.removeDish);
    return;
  }

  const checkout = event.target.closest("[data-checkout]");
  if (checkout) {
    if (state.cart.size === 0) {
      showToast("Add something delicious first");
      return;
    }
    closeCart();
    setView("checkout");
  }
}

function handleCheckoutClick(event) {
  const quantity = event.target.closest("[data-quantity]");
  if (quantity) {
    updateCartQuantity(quantity.dataset.dishId, Number(quantity.dataset.quantity));
    return;
  }

  const remove = event.target.closest("[data-remove-dish]");
  if (remove) {
    removeFromCart(remove.dataset.removeDish);
    return;
  }

  const payment = event.target.closest("[data-payment]");
  if (payment) {
    state.paymentMethod = payment.dataset.payment;
    renderCheckout();
    return;
  }

  const back = event.target.closest("[data-back-home]");
  if (back) {
    setView("home");
    return;
  }

  const place = event.target.closest("[data-open-confirm]");
  if (place) {
    if (state.cart.size === 0) {
      showToast("Your cart is empty");
      setView("home");
      return;
    }
    showConfirmModal();
  }
}

function handleProfileClick(event) {
  const favorite = event.target.closest("[data-open-favorite]");
  if (favorite) {
    setView("home", { silent: true });
    openRestaurant(favorite.dataset.openFavorite);
    return;
  }

  const reorder = event.target.closest("[data-reorder]");
  if (reorder) {
    const dishIds = reorder.dataset.reorder.split(",");
    dishIds.forEach((dishId) => addToCart(dishId, { quiet: true }));
    renderCart();
    openCart();
    showToast("Previous order added to cart");
  }
}

function handleTrackingClick(event) {
  const action = event.target.closest("[data-tracking-action]");
  if (!action) return;
  if (action.dataset.trackingAction === "home") {
    setView("home");
  }
  if (action.dataset.trackingAction === "support") {
    showToast("Support chat opened");
  }
}

function setView(view, options = {}) {
  state.currentView = view;
  [els.homeView, els.checkoutView, els.trackingView, els.profileView].forEach((section) => {
    section.classList.remove("is-active");
  });
  if (view === "home") {
    els.homeView.classList.add("is-active");
    if (!options.silent) renderHome();
  }
  if (view === "checkout") {
    renderCheckout();
    els.checkoutView.classList.add("is-active");
  }
  if (view === "tracking") {
    renderTracking();
    els.trackingView.classList.add("is-active");
  }
  if (view === "profile") {
    renderProfile();
    els.profileView.classList.add("is-active");
  }
  window.scrollTo({ top: 0, behavior: options.silent ? "auto" : "smooth" });
}

function renderServices() {
  els.serviceGrid.innerHTML = services
    .map(
      (service) => `
        <button class="service-card" data-service="${service.action}">
          <span class="service-mark">${serviceIcons[service.icon]}</span>
          <strong>${service.title}</strong>
          <span class="service-copy">${service.copy}</span>
        </button>
      `,
    )
    .join("");
}

function renderFilters() {
  els.filterRow.innerHTML = filters
    .map(
      (filter) => `
        <button class="filter-chip ${state.filters.has(filter) ? "is-active" : ""}" data-filter="${filter}">
          ${filter}
        </button>
      `,
    )
    .join("");
}

function renderHome() {
  if (state.loadingFeed) {
    els.homeFeed.innerHTML = `
      <section class="feed-section" aria-label="Loading restaurants">
        <div class="feed-title-row">
          <h3>Preparing the clean feed</h3>
          <span class="muted">Just a moment</span>
        </div>
        <div class="skeleton-grid">
          ${Array.from({ length: 4 }, () => `<div class="skeleton-card"></div>`).join("")}
        </div>
      </section>
    `;
    return;
  }

  const hasQuery = state.search.trim().length > 0;
  const hasFilters = state.filters.size > 0;

  if (hasQuery || hasFilters) {
    renderSearchResults();
    return;
  }

  const sections = [
    {
      title: "Recommended for you",
      hint: "Balanced picks with strong ratings",
      items: [...restaurants].sort((a, b) => b.rating - a.rating).slice(0, 4),
    },
    {
      title: "Popular near you",
      hint: "Loved around your location",
      items: [...restaurants].sort((a, b) => a.distance - b.distance).slice(0, 4),
    },
    {
      title: "Under ₹250",
      hint: "Better value, less hunting",
      items: restaurants.filter((restaurant) => restaurant.priceForTwo <= 250),
    },
    {
      title: "Healthy this evening",
      hint: "Fresh, lighter, still satisfying",
      items: restaurants.filter((restaurant) => hasTag(restaurant, "healthy")),
    },
    {
      title: "Top rated restaurants",
      hint: "4.5 and above",
      items: restaurants.filter((restaurant) => restaurant.rating >= 4.5),
    },
    {
      title: "Fast delivery",
      hint: "Usually arrives in under 25 minutes",
      items: restaurants.filter((restaurant) => restaurant.time <= 25),
    },
  ];

  els.homeFeed.innerHTML = sections
    .map((section) => renderRestaurantSection(section.title, section.hint, section.items))
    .join("");
}

function renderSearchResults() {
  const visibleRestaurants = restaurants.filter((restaurant) => restaurantMatchesSearch(restaurant) && restaurantMatchesFilters(restaurant));
  const visibleDishes = getAllDishes().filter(({ dish, restaurant }) => dishMatchesSearch(dish, restaurant) && dishMatchesFilters(dish, restaurant));
  const labelParts = [];
  if (state.search.trim()) labelParts.push(`"${escapeHtml(state.search.trim())}"`);
  if (state.filters.size) labelParts.push([...state.filters].map(escapeHtml).join(", "));
  const label = labelParts.join(" with ");

  if (!visibleRestaurants.length && !visibleDishes.length) {
    els.homeFeed.innerHTML = `
      <section class="empty-state">
        <div class="empty-illustration" aria-hidden="true"></div>
        <h3>No clean match found</h3>
        <p>Try a dish, cuisine, restaurant name, or a budget like under 250. Zoop will narrow it down instantly.</p>
      </section>
    `;
    return;
  }

  els.homeFeed.innerHTML = `
    ${
      visibleRestaurants.length
        ? renderRestaurantSection(
            `${visibleRestaurants.length} restaurant${visibleRestaurants.length === 1 ? "" : "s"} found`,
            label || "Matching your filters",
            visibleRestaurants,
          )
        : ""
    }
    ${
      visibleDishes.length
        ? `
          <section class="feed-section">
            <div class="feed-title-row">
              <h3>${visibleDishes.length} dish${visibleDishes.length === 1 ? "" : "es"} matched</h3>
              <span class="muted">${label || "Ready to add"}</span>
            </div>
            <div class="dish-result-grid">
              ${visibleDishes.slice(0, 12).map(({ dish, restaurant }) => renderDishCard(dish, restaurant)).join("")}
            </div>
          </section>
        `
        : ""
    }
  `;
}

function renderRestaurantSection(title, hint, items) {
  if (!items.length) return "";
  return `
    <section class="feed-section">
      <div class="feed-title-row">
        <h3>${title}</h3>
        <span class="muted">${hint}</span>
      </div>
      <div class="card-grid">
        ${items.map(renderRestaurantCard).join("")}
      </div>
    </section>
  `;
}

function renderRestaurantCard(restaurant) {
  const favorite = state.favorites.has(restaurant.id);
  return `
    <article class="restaurant-card" data-open-restaurant="${restaurant.id}" role="button" tabindex="0">
      <div class="restaurant-image-wrap">
        <img src="${ASSET}${restaurant.image}" alt="${restaurant.name}" loading="lazy">
        <button class="favorite-button ${favorite ? "is-favorite" : ""}" data-favorite="${restaurant.id}" aria-label="${favorite ? "Remove from" : "Add to"} favorites"></button>
      </div>
      <div class="restaurant-body">
        <div class="restaurant-title">
          <h3>${restaurant.name}</h3>
          <span class="rating-pill">${restaurant.rating.toFixed(1)}</span>
        </div>
        <div class="cuisine">${restaurant.cuisine}</div>
        <div class="restaurant-meta">
          <span class="tiny-pill">${restaurant.time} min</span>
          <span class="tiny-pill">${restaurant.distance.toFixed(1)} km</span>
          <span class="tiny-pill">${money(restaurant.priceForTwo)} for two</span>
        </div>
        <span class="offer-pill">${restaurant.offer}</span>
      </div>
    </article>
  `;
}

function renderDishCard(dish, restaurant) {
  const quantity = getCartQuantity(dish.id);
  return `
    <article class="dish-card">
      <div class="dish-thumb">
        <img src="${ASSET}${dish.image}" alt="${dish.name}" loading="lazy">
      </div>
      <div class="dish-info">
        <div class="dish-name-row">
          <span class="veg-mark ${dish.veg ? "" : "non-veg"}" aria-label="${dish.veg ? "Vegetarian" : "Non vegetarian"}"></span>
          <h4>${dish.name}</h4>
        </div>
        <p>${restaurant.name} · ${dish.description}</p>
        <div class="dish-foot">
          <span class="price">${money(dish.price)}</span>
          ${renderAddOrStepper(dish.id, quantity)}
        </div>
      </div>
    </article>
  `;
}

function renderAddOrStepper(dishId, quantity) {
  if (!quantity) {
    return `<button class="add-button" data-add-dish="${dishId}">Add</button>`;
  }
  return `
    <span class="stepper" aria-label="Quantity ${quantity}">
      <button data-quantity="-1" data-dish-id="${dishId}" aria-label="Decrease quantity">-</button>
      <span>${quantity}</span>
      <button data-quantity="1" data-dish-id="${dishId}" aria-label="Increase quantity">+</button>
    </span>
  `;
}

function openRestaurant(restaurantId) {
  state.selectedRestaurantId = restaurantId;
  state.currentMenuCategory = "Recommended";
  renderRestaurantModal();
  els.restaurantModal.hidden = false;
  syncScrollLock();
}

function closeRestaurant() {
  els.restaurantModal.hidden = true;
  els.restaurantModal.innerHTML = "";
  syncScrollLock();
}

function renderRestaurantModal() {
  const restaurant = restaurants.find((item) => item.id === state.selectedRestaurantId);
  if (!restaurant) return;
  const categories = ["Recommended", "Starters", "Main Course", "Desserts", "Beverages"];
  const menuDishes = restaurant.dishes.filter((dish) =>
    state.currentMenuCategory === "Recommended" ? dish.recommended : dish.category === state.currentMenuCategory,
  );
  const favorite = state.favorites.has(restaurant.id);

  els.restaurantModal.innerHTML = `
    <section class="restaurant-dialog" role="dialog" aria-modal="true" aria-labelledby="restaurantTitle">
      <div class="modal-topbar">
        <button class="close-button" data-close-restaurant aria-label="Close restaurant">×</button>
      </div>
      <div class="restaurant-modal-scroll">
        <div class="modal-hero">
          <div class="modal-hero-img">
            <img src="${ASSET}${restaurant.image}" alt="${restaurant.name}">
          </div>
          <div class="modal-hero-copy">
            <span class="eyebrow">${restaurant.cuisine}</span>
            <h2 id="restaurantTitle">${restaurant.name}</h2>
            <div class="restaurant-meta">
              <span class="rating-pill">${restaurant.rating.toFixed(1)} rated</span>
              <span class="tiny-pill">${restaurant.time} min</span>
              <span class="tiny-pill">${restaurant.distance.toFixed(1)} km</span>
              <span class="tiny-pill">${money(restaurant.priceForTwo)} for two</span>
            </div>
            <div class="offer-card">
              <strong>${restaurant.offer}</strong>
              <span class="muted">Best coupon is calculated again at checkout.</span>
            </div>
            <button class="ghost-button" data-favorite="${restaurant.id}">
              ${favorite ? "Saved to favorites" : "Add to favorites"}
            </button>
          </div>
        </div>

        <div class="menu-controls" aria-label="Menu sections">
          ${categories
            .map(
              (category) => `
                <button class="menu-tab ${state.currentMenuCategory === category ? "is-active" : ""}" data-menu-category="${category}">
                  ${category}
                </button>
              `,
            )
            .join("")}
        </div>

        <div class="menu-list">
          ${
            menuDishes.length
              ? menuDishes.map((dish) => renderMenuDish(dish)).join("")
              : `<div class="empty-state"><div class="empty-illustration" aria-hidden="true"></div><h3>No dishes here yet</h3><p>Try another menu section.</p></div>`
          }
        </div>
      </div>
    </section>
  `;
}

function renderMenuDish(dish) {
  const quantity = getCartQuantity(dish.id);
  return `
    <article class="menu-dish">
      <div class="menu-dish-copy">
        <div class="dish-name-row">
          <span class="veg-mark ${dish.veg ? "" : "non-veg"}"></span>
          <span class="rating-pill">${dish.rating.toFixed(1)}</span>
        </div>
        <h3>${dish.name}</h3>
        <strong class="price">${money(dish.price)}</strong>
        <p>${dish.description}</p>
      </div>
      <div class="menu-dish-img">
        <img src="${ASSET}${dish.image}" alt="${dish.name}">
        ${renderAddOrStepper(dish.id, quantity)}
      </div>
    </article>
  `;
}

function toggleFavorite(restaurantId) {
  const restaurant = restaurants.find((item) => item.id === restaurantId);
  if (!restaurant) return;
  if (state.favorites.has(restaurantId)) {
    state.favorites.delete(restaurantId);
    showToast(`${restaurant.name} removed from favorites`);
  } else {
    state.favorites.add(restaurantId);
    showToast(`${restaurant.name} saved to favorites`);
  }
  renderHome();
  renderProfile();
}

function addToCart(dishId, options = {}) {
  const found = findDish(dishId);
  if (!found) return;
  const existing = state.cart.get(dishId);
  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.set(dishId, {
      dish: found.dish,
      restaurant: found.restaurant,
      quantity: 1,
    });
  }
  renderCart();
  renderHome();
  renderCheckout();
  if (!options.quiet) showToast(`${found.dish.name} added to cart`);
}

function updateCartQuantity(dishId, delta) {
  const item = state.cart.get(dishId);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) {
    state.cart.delete(dishId);
  }
  renderCart();
  renderHome();
  renderCheckout();
}

function removeFromCart(dishId) {
  const item = state.cart.get(dishId);
  state.cart.delete(dishId);
  renderCart();
  renderHome();
  renderCheckout();
  if (item) showToast(`${item.dish.name} removed`);
}

function renderCart() {
  const items = [...state.cart.values()];
  const bill = calculateBill();
  els.cartCount.textContent = String(items.reduce((total, item) => total + item.quantity, 0));

  els.cartDrawer.innerHTML = `
    <div class="drawer-head">
      <div>
        <h2>Your cart</h2>
        <span class="muted">${items.length ? `${items.length} item${items.length === 1 ? "" : "s"}` : "Ready when you are"}</span>
      </div>
      <button class="close-button" data-cart-close aria-label="Close cart">×</button>
    </div>
    <div class="cart-body">
      ${
        items.length
          ? `
            <div class="cart-items">
              ${items.map(renderCartItem).join("")}
            </div>
            ${renderBill(bill)}
            ${renderCouponPanel(bill)}
          `
          : `
            <section class="empty-state">
              <div class="empty-illustration" aria-hidden="true"></div>
              <h3>Your cart is beautifully empty</h3>
              <p>Add dishes from any restaurant. Zoop will apply the best coupon automatically.</p>
            </section>
          `
      }
    </div>
    <div class="drawer-footer">
      <button class="primary-button" data-checkout ${items.length ? "" : "disabled"}>
        ${items.length ? `Checkout · ${money(bill.grandTotal)}` : "Add items to checkout"}
      </button>
    </div>
  `;
}

function renderCartItem(item) {
  return `
    <article class="cart-item">
      <div class="cart-thumb">
        <img src="${ASSET}${item.dish.image}" alt="${item.dish.name}">
      </div>
      <div>
        <h3>${item.dish.name}</h3>
        <p>${item.restaurant.name}</p>
        <div class="cart-item-foot">
          <span class="price">${money(item.dish.price * item.quantity)}</span>
          <span class="stepper">
            <button data-quantity="-1" data-dish-id="${item.dish.id}" aria-label="Decrease quantity">-</button>
            <span>${item.quantity}</span>
            <button data-quantity="1" data-dish-id="${item.dish.id}" aria-label="Increase quantity">+</button>
          </span>
        </div>
        <button class="remove-button" data-remove-dish="${item.dish.id}">Remove</button>
      </div>
    </article>
  `;
}

function renderBill(bill) {
  return `
    <section class="bill-card" aria-label="Bill summary">
      <div class="bill-row"><span>Item subtotal</span><strong>${money(bill.subtotal)}</strong></div>
      <div class="bill-row"><span>Delivery fee</span><strong>${money(bill.deliveryFee)}</strong></div>
      <div class="bill-row"><span>Platform fee</span><strong>${money(bill.platformFee)}</strong></div>
      <div class="bill-row"><span>Taxes</span><strong>${money(bill.taxes)}</strong></div>
      <div class="bill-row discount"><span>Discount${bill.bestCoupon ? ` · ${bill.bestCoupon.code}` : ""}</span><strong>- ${money(bill.discount)}</strong></div>
      <div class="bill-row strong"><span>Grand total</span><strong>${money(bill.grandTotal)}</strong></div>
    </section>
  `;
}

function renderCouponPanel(bill) {
  if (!bill.subtotal) return "";
  const best = bill.bestCoupon;
  return `
    <section>
      <div class="coupon-applied">
        <strong>${best ? `${best.code} applied automatically` : "No coupon eligible yet"}</strong>
        <span>${best ? `Best coupon applied automatically. You saved ${money(best.discount)}.` : "Add more to unlock ZOOP50, FREEDEL or FIRST100."}</span>
      </div>
      <details class="coupon-details">
        <summary>Other available coupons</summary>
        <div class="coupon-list">
          ${bill.coupons
            .map(
              (coupon) => `
                <article class="${coupon.isBest ? "is-best" : ""}">
                  <strong>${coupon.code}</strong>
                  <span>${coupon.title}</span>
                  <small>${coupon.eligible ? `Eligible · saves ${money(coupon.discount)}` : "Not eligible for this cart"}</small>
                </article>
              `,
            )
            .join("")}
        </div>
      </details>
    </section>
  `;
}

function openCart() {
  renderCart();
  els.cartBackdrop.hidden = false;
  els.cartDrawer.setAttribute("aria-hidden", "false");
  requestAnimationFrame(() => els.cartDrawer.classList.add("is-open"));
  syncScrollLock();
}

function closeCart() {
  els.cartDrawer.classList.remove("is-open");
  els.cartDrawer.setAttribute("aria-hidden", "true");
  setTimeout(() => {
    if (!els.cartDrawer.classList.contains("is-open")) els.cartBackdrop.hidden = true;
    syncScrollLock();
  }, 280);
}

function renderCheckout() {
  const items = [...state.cart.values()];
  const bill = calculateBill();

  els.checkoutView.innerHTML = `
    <div class="checkout-page">
      <div class="checkout-main">
        <button class="text-button" data-back-home>Back to restaurants</button>
        <div>
          <span class="eyebrow">Checkout</span>
          <h1>Review before Zoop places it.</h1>
          <p class="muted">One more confirmation stands between this page and the restaurant kitchen.</p>
        </div>

        <section class="address-card">
          <h2>Delivery address</h2>
          <p><strong>Mayur</strong><br>Flat 1204, Hiranandani Estate, Thane West, Maharashtra 400607<br>Leave at door if the bell is unanswered.</p>
        </section>

        <section class="payment-card">
          <h2>Payment method</h2>
          <div class="payment-options">
            ${["UPI", "Card", "Cash on Delivery"]
              .map(
                (method) => `
                  <button class="payment-option ${state.paymentMethod === method ? "is-active" : ""}" data-payment="${method}">
                    ${method}
                  </button>
                `,
              )
              .join("")}
          </div>
        </section>

        <section class="payment-card">
          <h2>Delivery instructions</h2>
          <textarea class="instruction-box" id="deliveryInstructions" placeholder="Example: call when you reach the lobby">${escapeHtml(
            state.deliveryInstructions,
          )}</textarea>
        </section>
      </div>

      <aside class="summary-card checkout-summary">
        <h2>Final bill</h2>
        ${
          items.length
            ? `
              <div class="cart-items">
                ${items.map(renderCartItem).join("")}
              </div>
              ${renderBill(bill)}
              ${renderCouponPanel(bill)}
              <div class="checkout-actions">
                <button class="primary-button" data-open-confirm>Place order safely</button>
              </div>
            `
            : `
              <section class="empty-state">
                <div class="empty-illustration" aria-hidden="true"></div>
                <h3>No items to checkout</h3>
                <p>Add a dish and come back here for the final review.</p>
              </section>
            `
        }
      </aside>
    </div>
  `;
}

function showConfirmModal() {
  els.confirmModal.hidden = false;
  syncScrollLock();
}

function hideConfirmModal() {
  els.confirmModal.hidden = true;
  syncScrollLock();
}

function placeOrder() {
  const items = [...state.cart.values()].map((item) => ({
    dishId: item.dish.id,
    dishName: item.dish.name,
    restaurantName: item.restaurant.name,
    quantity: item.quantity,
    price: item.dish.price,
  }));
  if (!items.length) {
    hideConfirmModal();
    showToast("Your cart is empty");
    return;
  }
  const bill = calculateBill();
  state.lastOrder = {
    id: `ZP${String(Date.now()).slice(-6)}`,
    items,
    bill,
    paymentMethod: state.paymentMethod,
    instructions: state.deliveryInstructions,
    eta: 28,
    placedAt: new Date(),
  };
  state.cart.clear();
  state.trackingStep = 0;
  renderCart();
  renderHome();
  renderCheckout();
  hideConfirmModal();
  setView("tracking");
  startTracking();
  showToast(`<strong>Order ${state.lastOrder.id}</strong> placed`);
}

function startTracking() {
  clearInterval(state.trackingTimer);
  state.trackingTimer = setInterval(() => {
    if (state.trackingStep >= trackingSteps.length - 1) {
      clearInterval(state.trackingTimer);
      return;
    }
    state.trackingStep += 1;
    if (state.currentView === "tracking") renderTracking();
  }, 3800);
}

function renderTracking() {
  if (!state.lastOrder) {
    els.trackingView.innerHTML = `
      <section class="tracking-page">
        <button class="text-button" data-tracking-action="home">Back to restaurants</button>
        <div class="empty-state">
          <div class="empty-illustration" aria-hidden="true"></div>
          <h3>No live order yet</h3>
          <p>Place an order and the tracking timeline will appear here.</p>
        </div>
      </section>
    `;
    return;
  }

  const minutesLeft = Math.max(0, state.lastOrder.eta - state.trackingStep * 6);
  els.trackingView.innerHTML = `
    <section class="tracking-page">
      <button class="text-button" data-tracking-action="home">Back to restaurants</button>
      <div>
        <span class="eyebrow">Order ${state.lastOrder.id}</span>
        <h1>Your food is moving.</h1>
        <p class="muted">${state.lastOrder.items.length} item${state.lastOrder.items.length === 1 ? "" : "s"} · ${state.lastOrder.paymentMethod} · ${money(
          state.lastOrder.bill.grandTotal,
        )}</p>
      </div>
      <div class="eta-card">
        <div>
          <span>Estimated delivery</span>
          <strong>${minutesLeft ? `${minutesLeft} min` : "Delivered"}</strong>
        </div>
        <span class="tiny-pill">Live</span>
      </div>
      <div class="tracking-layout">
        <section class="timeline-card">
          <div class="timeline">
            ${trackingSteps
              .map(
                ([title, copy], index) => `
                  <article class="timeline-step ${index < state.trackingStep ? "is-done" : ""} ${index === state.trackingStep ? "is-active" : ""}">
                    <span class="timeline-dot" aria-hidden="true"></span>
                    <div>
                      <h3>${title}</h3>
                      <p>${copy}</p>
                    </div>
                  </article>
                `,
              )
              .join("")}
          </div>
        </section>
        <aside class="rider-card">
          <div class="rider-top">
            <span class="avatar">AK</span>
            <div>
              <h2>Akash Kumar</h2>
              <p class="muted">Rider partner · 4.9 rated</p>
            </div>
          </div>
          <div class="bill-card">
            <div class="bill-row"><span>Vehicle</span><strong>MH 04 EV 2190</strong></div>
            <div class="bill-row"><span>Pickup</span><strong>${state.lastOrder.items[0].restaurantName}</strong></div>
            <div class="bill-row"><span>Support</span><strong>Chat ready</strong></div>
          </div>
          <button class="ghost-button" data-tracking-action="support">Contact support</button>
        </aside>
      </div>
    </section>
  `;
}

function renderProfile() {
  const favoriteRestaurants = restaurants.filter((restaurant) => state.favorites.has(restaurant.id));
  const previousOrderRows = [
    {
      title: "Dakshin breakfast combo",
      meta: "Mysore Masala Dosa, Filter Coffee",
      dishIds: ["dd-masala-dosa", "dd-filter-coffee"],
    },
    {
      title: "Pizza night",
      meta: "Classic Margherita, Garlic Dough Bites",
      dishIds: ["ss-margherita", "ss-garlic-bites"],
    },
  ];
  if (state.lastOrder) {
    previousOrderRows.unshift({
      title: `Latest order ${state.lastOrder.id}`,
      meta: state.lastOrder.items.map((item) => `${item.quantity}× ${item.dishName}`).join(", "),
      dishIds: state.lastOrder.items.map((item) => item.dishId),
    });
  }

  els.profileView.innerHTML = `
    <section class="profile-page">
      <div class="profile-hero">
        <div>
          <span class="eyebrow">Profile</span>
          <h1>Mayur</h1>
          <p>Thane food explorer · Zoop Gold member</p>
        </div>
        <span class="profile-avatar">M</span>
      </div>

      <div class="profile-grid">
        <section class="profile-card">
          <h2>Saved addresses</h2>
          <ul>
            <li><strong>Home</strong><br><span class="muted">Hiranandani Estate, Thane West</span></li>
            <li><strong>Work</strong><br><span class="muted">Lodha iThink, Kolshet Road</span></li>
          </ul>
        </section>

        <section class="profile-card">
          <h2>Payment methods</h2>
          <ul>
            <li><strong>UPI</strong><br><span class="muted">mayur@upi</span></li>
            <li><strong>Card</strong><br><span class="muted">Visa ending 4242</span></li>
            <li><strong>Cash on Delivery</strong><br><span class="muted">Available for eligible orders</span></li>
          </ul>
        </section>

        <section class="profile-card">
          <h2>Previous orders</h2>
          <ul>
            ${previousOrderRows
              .map(
                (order) => `
                  <li>
                    <strong>${order.title}</strong><br>
                    <span class="muted">${order.meta}</span><br>
                    <button class="text-button" data-reorder="${order.dishIds.join(",")}">Reorder</button>
                  </li>
                `,
              )
              .join("")}
          </ul>
        </section>

        <section class="profile-card">
          <h2>Favorites</h2>
          <ul>
            ${
              favoriteRestaurants.length
                ? favoriteRestaurants
                    .map(
                      (restaurant) => `
                        <li>
                          <strong>${restaurant.name}</strong><br>
                          <span class="muted">${restaurant.cuisine}</span><br>
                          <button class="text-button" data-open-favorite="${restaurant.id}">Open restaurant</button>
                        </li>
                      `,
                    )
                    .join("")
                : `<li><strong>No favorites yet</strong><br><span class="muted">Tap the heart on a restaurant card to save it here.</span></li>`
            }
          </ul>
        </section>
      </div>
    </section>
  `;
}

function calculateBill() {
  const items = [...state.cart.values()];
  const subtotal = items.reduce((sum, item) => sum + item.dish.price * item.quantity, 0);
  const healthySubtotal = items.reduce((sum, item) => {
    return sum + (item.dish.tags.includes("healthy") ? item.dish.price * item.quantity : 0);
  }, 0);
  const deliveryFee = subtotal ? 39 : 0;
  const platformFee = subtotal ? 7 : 0;
  const taxes = subtotal ? Math.round(subtotal * 0.05) : 0;
  const baseBill = { subtotal, healthySubtotal, deliveryFee, platformFee, taxes };
  const coupons = couponRules.map((rule) => {
    const eligible = rule.test(baseBill);
    const discount = eligible ? Math.min(rule.value(baseBill), subtotal + deliveryFee) : 0;
    return {
      code: rule.code,
      title: rule.title,
      eligible,
      discount,
      isBest: false,
    };
  });
  const bestCoupon = coupons.reduce((best, coupon) => (coupon.discount > (best?.discount || 0) ? coupon : best), null);
  if (bestCoupon && bestCoupon.discount > 0) bestCoupon.isBest = true;
  const discount = bestCoupon?.discount || 0;
  const grandTotal = Math.max(0, subtotal + deliveryFee + platformFee + taxes - discount);
  return {
    ...baseBill,
    coupons,
    bestCoupon: bestCoupon?.discount ? bestCoupon : null,
    discount,
    grandTotal,
  };
}

function restaurantMatchesSearch(restaurant) {
  const parsed = parseSearch(state.search);
  const budgetOk = parsed.budget == null || restaurant.priceForTwo <= parsed.budget || restaurant.dishes.some((dish) => dish.price <= parsed.budget);
  if (!parsed.text) return budgetOk;
  const haystack = getRestaurantHaystack(restaurant);
  return budgetOk && parsed.words.every((word) => haystack.includes(word));
}

function dishMatchesSearch(dish, restaurant) {
  const parsed = parseSearch(state.search);
  const budgetOk = parsed.budget == null || dish.price <= parsed.budget;
  if (!parsed.text) return budgetOk;
  const haystack = getDishHaystack(dish, restaurant);
  return budgetOk && parsed.words.every((word) => haystack.includes(word));
}

function restaurantMatchesFilters(restaurant) {
  return [...state.filters].every((filter) => {
    if (filter === "Fast Delivery") return restaurant.time <= 25;
    if (filter === "Rating 4.0+") return restaurant.rating >= 4.0;
    if (filter === "Under ₹250") return restaurant.priceForTwo <= 250 || restaurant.dishes.some((dish) => dish.price <= 250);
    if (filter === "Pure Veg") return restaurant.isVeg;
    if (filter === "Healthy") return hasTag(restaurant, "healthy");
    if (filter === "Offers") return Boolean(restaurant.offer);
    if (filter === "Spicy") return hasTag(restaurant, "spicy");
    if (filter === "Desserts") return hasTag(restaurant, "dessert") || restaurant.cuisine.toLowerCase().includes("dessert");
    return true;
  });
}

function dishMatchesFilters(dish, restaurant) {
  return [...state.filters].every((filter) => {
    if (filter === "Fast Delivery") return restaurant.time <= 25;
    if (filter === "Rating 4.0+") return restaurant.rating >= 4.0 || dish.rating >= 4.0;
    if (filter === "Under ₹250") return dish.price <= 250;
    if (filter === "Pure Veg") return dish.veg;
    if (filter === "Healthy") return dish.tags.includes("healthy") || restaurant.tags.includes("healthy");
    if (filter === "Offers") return Boolean(restaurant.offer);
    if (filter === "Spicy") return dish.tags.includes("spicy") || restaurant.tags.includes("spicy");
    if (filter === "Desserts") return dish.category === "Desserts" || dish.tags.includes("dessert");
    return true;
  });
}

function parseSearch(rawQuery) {
  const lower = rawQuery.toLowerCase().replace(/rs\.?/g, "₹");
  const budgetMatch = lower.match(/(?:under|below|less than)\s*₹?\s*(\d+)/);
  const budget = budgetMatch ? Number(budgetMatch[1]) : null;
  const text = lower
    .replace(/(?:under|below|less than)\s*₹?\s*\d+/g, " ")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
  return {
    budget,
    text,
    words: text ? text.split(" ") : [],
  };
}

function getRestaurantHaystack(restaurant) {
  return [
    restaurant.name,
    restaurant.cuisine,
    restaurant.offer,
    restaurant.tags.join(" "),
    restaurant.dishes.map((dish) => `${dish.name} ${dish.category} ${dish.tags.join(" ")}`).join(" "),
  ]
    .join(" ")
    .toLowerCase();
}

function getDishHaystack(dish, restaurant) {
  return [dish.name, dish.description, dish.category, dish.tags.join(" "), restaurant.name, restaurant.cuisine, restaurant.tags.join(" ")]
    .join(" ")
    .toLowerCase();
}

function hasTag(restaurant, tag) {
  return restaurant.tags.includes(tag) || restaurant.dishes.some((dish) => dish.tags.includes(tag));
}

function getAllDishes() {
  return restaurants.flatMap((restaurant) => restaurant.dishes.map((dish) => ({ dish, restaurant })));
}

function findDish(dishId) {
  for (const restaurant of restaurants) {
    const dish = restaurant.dishes.find((item) => item.id === dishId);
    if (dish) return { dish, restaurant };
  }
  return null;
}

function getCartQuantity(dishId) {
  return state.cart.get(dishId)?.quantity || 0;
}

function money(value) {
  return `₹${Math.round(value).toLocaleString("en-IN")}`;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = message;
  els.toastStack.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
  }, 2200);
  setTimeout(() => toast.remove(), 2600);
}

function syncScrollLock() {
  const lock = !els.restaurantModal.hidden || !els.confirmModal.hidden || els.cartDrawer.classList.contains("is-open");
  document.body.classList.toggle("no-scroll", lock);
}

window.zoopSetHome = () => setView("home");
window.zoopToast = showToast;
