// Grand Line Store - beginner-friendly frontend shopping demo
// Product images are stored in the local assets folder.
const products = [
 {id:1,name:"Straw Hat Hoodie",category:"Hoodies",price:2999,rating:4.8,reviews:120,tag:"BESTSELLER",description:"A cosy black hoodie with a bold pirate-crew inspired emblem. Perfect for cool evenings on the deck.",image:"assets/hoodie.jpg",sizes:["S","M","L","XL"]},
 {id:2,name:"Luffy Graphic Tee",category:"T-Shirts",price:1499,rating:4.7,reviews:95,tag:"POPULAR",description:"Soft everyday cotton tee with an adventure-ready graphic look.",image:"assets/tee.jpg",sizes:["S","M","L","XL"]},
 {id:3,name:"Gear Fifth Sneakers",category:"Shoes",price:5999,rating:4.9,reviews:80,tag:"LIMITED",description:"Streetwear sneakers inspired by the energy and movement of the new world.",image:"assets/sneakers.jpg",sizes:["7","8","9","10","11"]},
 {id:4,name:"Pirate Crew Socks",category:"Socks",price:799,rating:4.6,reviews:70,tag:"",description:"A comfortable pair of crew socks for everyday adventures.",image:"assets/socks.jpg",sizes:["Free Size"]},
 {id:5,name:"Straw Hat Cap",category:"Caps",price:999,rating:4.7,reviews:64,tag:"FAN FAVOURITE",description:"Classic casual cap with a warm straw-hat colour palette.",image:"assets/straw-hat.jpg",sizes:["Adjustable"]},
 {id:6,name:"Jolly Roger Pendant",category:"Accessories",price:1199,rating:4.5,reviews:42,tag:"",description:"A compact statement pendant for fans who carry their crew everywhere.",image:"assets/cat-accessories.jpg",sizes:[]},
 {id:7,name:"Wanted Crew Poster",category:"Posters",price:499,rating:4.8,reviews:110,tag:"BESTSELLER",description:"Decorate your room with a vintage wanted-poster inspired print.",image:"assets/wanted-poster.jpg",sizes:["A4","A3"]},
 {id:8,name:"Red Line Oversized Tee",category:"T-Shirts",price:1699,rating:4.6,reviews:38,tag:"NEW",description:"Relaxed-fit oversized tee with a bold red and black streetwear feel.",image:"assets/tee.jpg",sizes:["S","M","L","XL"]},
 {id:9,name:"Marine Zip Hoodie",category:"Hoodies",price:3299,rating:4.7,reviews:51,tag:"NEW",description:"A versatile zip hoodie inspired by the world of pirates and marines.",image:"assets/hoodie.jpg",sizes:["S","M","L","XL"]},
 {id:10,name:"Thousand Sunny Trainers",category:"Shoes",price:6499,rating:4.8,reviews:29,tag:"",description:"Bold everyday trainers with a bright, sea-adventure inspired look.",image:"assets/sneakers.jpg",sizes:["7","8","9","10"]},
 {id:11,name:"Nakama Ankle Socks",category:"Socks",price:599,rating:4.4,reviews:25,tag:"",description:"Soft ankle socks with a subtle crew-inspired design.",image:"assets/socks.jpg",sizes:["Free Size"]},
 {id:12,name:"New World Dad Cap",category:"Caps",price:1099,rating:4.6,reviews:31,tag:"",description:"A clean low-profile cap to finish your everyday outfit.",image:"assets/straw-hat.jpg",sizes:["Adjustable"]},
 {id:13,name:"Compass of Adventure",category:"Accessories",price:899,rating:4.5,reviews:22,tag:"",description:"A decorative compass accessory for your desk or collection shelf.",image:"assets/cat-accessories.jpg",sizes:[]},
 {id:14,name:"Grand Line Art Print",category:"Posters",price:699,rating:4.9,reviews:56,tag:"",description:"A gallery-style art print for your anime-inspired room setup.",image:"assets/wanted-poster.jpg",sizes:["A4","A3"]},
 {id:15,name:"Black Flag Graphic Tee",category:"T-Shirts",price:1399,rating:4.5,reviews:47,tag:"",description:"A simple black graphic tee with a bold crew-inspired style.",image:"assets/tee.jpg",sizes:["S","M","L","XL"]},
 {id:16,name:"Captain's Street Hoodie",category:"Hoodies",price:3499,rating:4.9,reviews:73,tag:"TOP RATED",description:"A premium-feel hoodie made for long journeys and late-night anime sessions.",image:"assets/hoodie.jpg",sizes:["S","M","L","XL"]},
 {id:17,name:"Crew Emblem Keychain",category:"Accessories",price:399,rating:4.3,reviews:19,tag:"",description:"A small collectible keychain for your bag, keys or display shelf.",image:"assets/cat-accessories.jpg",sizes:[]},
 {id:18,name:"Pirate Flag Wall Print",category:"Posters",price:599,rating:4.7,reviews:40,tag:"",description:"A striking print to add some Grand Line energy to your room.",image:"assets/wanted-poster.jpg",sizes:["A4","A3"]}
];

let cart = JSON.parse(localStorage.getItem("grandLineCart")) || [];
let currentCategory = "All";
let authMode = "login";
let wishlist = JSON.parse(localStorage.getItem("grandLineWishlist")) || [];

// Arrow function: save cart data permanently in localStorage.
const saveCart = () => localStorage.setItem("grandLineCart", JSON.stringify(cart));
const money = amount => "NPR " + amount.toLocaleString("en-IN");
const getProduct = id => products.find(product => product.id === Number(id));

// Render product cards from the products array.
const renderProducts = () => {
  const searchText = $("#searchInput").val()?.toLowerCase() || "";
  let shownProducts = products.filter(product => {
    const categoryMatch = currentCategory === "All" || product.category === currentCategory;
    const searchMatch = (product.name + " " + product.category + " " + product.description).toLowerCase().includes(searchText);
    return categoryMatch && searchMatch;
  });
  const sortValue = $("#sortSelect").val();
  if (sortValue === "low") shownProducts.sort((a,b) => a.price - b.price);
  if (sortValue === "high") shownProducts.sort((a,b) => b.price - a.price);
  $("#productGrid").html(shownProducts.map(product => `
    <article class="product-card">
      <div class="product-image"><img src="${product.image}" alt="${product.name}" loading="lazy">
        ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ""}
        <button class="wish-btn ${wishlist.includes(product.id) ? "liked" : ""}" data-wish="${product.id}" aria-label="Add to wishlist">${wishlist.includes(product.id) ? "♥" : "♡"}</button>
      </div>
      <div class="product-info"><div class="product-category">${product.category}</div><h3>${product.name}</h3>
        <div class="rating">★★★★★ <span>${product.rating} (${product.reviews} reviews)</span></div>
        <div class="product-price">${money(product.price)}</div>
        <div class="product-actions"><button class="btn btn-red add-cart" data-id="${product.id}">ADD TO CART</button><button class="btn btn-outline view-details" data-id="${product.id}">DETAILS</button></div>
      </div>
    </article>`).join(""));
  $("#noResults").prop("hidden", shownProducts.length !== 0);
};

// Arrow function: add a product and its quantity to the cart.
const addToCart = (id, size = "") => {
  const existing = cart.find(item => item.id === Number(id) && item.size === size);
  if (existing) existing.quantity += 1;
  else cart.push({id:Number(id), quantity:1, size});
  saveCart();
  updateCart();
  showToast("Added to your cart");
};

// Arrow function: remove a cart row.
const removeFromCart = id => {
  cart = cart.filter(item => !(item.id === Number(id.split("-")[0]) && item.size === id.split("-").slice(1).join("-")));
  saveCart(); updateCart();
};

// Arrow function: calculate subtotal from product price multiplied by quantity.
const calculateTotal = () => cart.reduce((total, item) => {
  const product = getProduct(item.id);
  return total + (product ? product.price * item.quantity : 0);
}, 0);

const updateCart = () => {
  const itemCount = cart.reduce((sum,item) => sum + item.quantity, 0);
  $("#cartCount, #drawerCount").text(itemCount);
  $("#cartSubtotal").text(money(calculateTotal()));
  if (!cart.length) {
    $("#cartItems").html('<div class="empty-cart"><div style="font-size:42px">🛒</div><h4>Your cart is sailing empty.</h4><p>Add something from the collection to get started.</p></div>');
  } else {
    $("#cartItems").html(cart.map(item => {
      const product = getProduct(item.id);
      if (!product) return "";
      const key = `${item.id}-${item.size}`;
      return `<div class="cart-row"><img src="${product.image}" alt="${product.name}"><div><h4>${product.name}</h4><p>${money(product.price)}</p><div class="quantity-control"><button class="quantity-change" data-key="${key}" data-change="-1">−</button><span>${item.quantity}</span><button class="quantity-change" data-key="${key}" data-change="1">+</button></div>${item.size ? `<small>Size: ${item.size}</small>` : ""}</div><button class="remove-item" data-remove="${key}" aria-label="Remove item">×</button></div>`;
    }).join(""));
  }
  $("#checkoutBtn").prop("disabled", cart.length === 0).css("opacity", cart.length ? "1" : ".5");
};

// jQuery event delegation: product cards are rendered dynamically.
$("#productGrid").on("click", ".add-cart", function() {
  const product = getProduct($(this).data("id"));
  addToCart(product.id, product.sizes.length ? product.sizes[0] : "");
});
$("#productGrid").on("click", ".view-details", function() { openProductDetails($(this).data("id")); });
$("#productGrid").on("click", ".wish-btn", function() {
  const id = Number($(this).data("wish"));
  wishlist = wishlist.includes(id) ? wishlist.filter(item => item !== id) : [...wishlist, id];
  localStorage.setItem("grandLineWishlist", JSON.stringify(wishlist));
  renderProducts();
  showToast(wishlist.includes(id) ? "Saved to your wishlist" : "Removed from wishlist");
});

// Category filter and sorting use jQuery.
$("#categoryFilters").on("click", ".filter-pill", function() {
  $(".filter-pill").removeClass("active");
  $(this).addClass("active");
  currentCategory = $(this).data("category");
  renderProducts();
});
$(".category-tile").on("click", function() {
  currentCategory = $(this).data("pick");
  $(".filter-pill").removeClass("active");
  $(`.filter-pill[data-category="${currentCategory}"]`).addClass("active");
  renderProducts();
  $("html, body").animate({scrollTop: $("#shop").offset().top - 70}, 450);
});
$("#searchInput").on("input", renderProducts);
$("#sortSelect").on("change", renderProducts);

// Cart quantity updates.
$("#cartItems").on("click", ".quantity-change", function() {
  const [id, ...sizeParts] = String($(this).data("key")).split("-");
  const size = sizeParts.join("-");
  const item = cart.find(row => row.id === Number(id) && row.size === size);
  if (item) {
    item.quantity += Number($(this).data("change"));
    if (item.quantity <= 0) cart = cart.filter(row => row !== item);
  }
  saveCart(); updateCart();
});
$("#cartItems").on("click", ".remove-item", function() { removeFromCart(String($(this).data("remove"))); });

const openCart = () => { $("#cartDrawer, #cartOverlay").addClass("open show"); };
const closeCart = () => { $("#cartDrawer").removeClass("open"); $("#cartOverlay").removeClass("show"); };
$("#openCart").on("click", openCart);
$("#closeCart, #cartOverlay").on("click", closeCart);

// Modal helpers. jQuery handles showing and hiding; closeModal is an arrow function.
const openModal = selector => $(selector).addClass("open");
const closeModal = () => $(".modal-shell").removeClass("open");
$(".modal-close").on("click", () => closeModal()); // required arrow-function modal closing event
$(".modal-shell").on("click", function(event) { if (event.target === this) closeModal(); });
$(document).on("keydown", event => { if (event.key === "Escape") { closeModal(); closeCart(); $("#mainNav").removeClass("open"); } });

// Hamburger menu: jQuery toggles the mobile navigation.
$("#hamburger").on("click", () => $("#mainNav").toggleClass("open"));
$("#mainNav a").on("click", () => $("#mainNav").removeClass("open"));

// Product detail modal and recently viewed sessionStorage.
const openProductDetails = id => {
  const product = getProduct(id);
  if (!product) return;
  let recentlyViewed = JSON.parse(sessionStorage.getItem("recentlyViewed")) || [];
  recentlyViewed = [product.id, ...recentlyViewed.filter(item => item !== product.id)].slice(0,5);
  sessionStorage.setItem("recentlyViewed", JSON.stringify(recentlyViewed));
  const sizeControl = product.sizes.length ? `<label class="product-category">SELECT SIZE</label><select id="detailSize" class="size-select">${product.sizes.map(size => `<option>${size}</option>`).join("")}</select>` : "";
  $("#detailContent").html(`<div class="detail-layout"><img src="${product.image}" alt="${product.name}"><div><p class="eyebrow red-text">${product.category}</p><h3>${product.name}</h3><div class="rating">★★★★★ <span>${product.rating} (${product.reviews} reviews)</span></div><div class="detail-price">${money(product.price)}</div><p>${product.description}</p>${sizeControl}<button class="btn btn-red w-100" id="detailAdd" data-id="${product.id}">ADD TO CART →</button><p class="demo-disclaimer">Recently viewed products are temporarily saved for this browser session.</p></div></div>`);
  openModal("#detailModal");
};
$("#detailContent").on("click", "#detailAdd", function() {
  const product = getProduct($(this).data("id"));
  const size = $("#detailSize").val() || "";
  addToCart(product.id, size); closeModal();
});

// Login/register simulation stored locally in this browser only.
$("#openAuth").on("click", () => { authMode = "login"; updateAuthMode(); openModal("#authModal"); });
$(".auth-tab").on("click", function() { authMode = $(this).data("mode"); updateAuthMode(); });
const updateAuthMode = () => {
  $(".auth-tab").removeClass("active");
  $(`.auth-tab[data-mode="${authMode}"]`).addClass("active");
  $("#nameField").prop("hidden", authMode !== "register");
  $("#authName").prop("required", authMode === "register");
  $("#authTitle").text(authMode === "login" ? "LOGIN TO YOUR ACCOUNT" : "CREATE YOUR ACCOUNT");
  $("#authSubmit").text(authMode === "login" ? "LOGIN →" : "REGISTER →");
  $("#authMessage").text("");
};
$("#togglePassword").on("click", function() {
  const field = $("#authPassword");
  const showing = field.attr("type") === "text";
  field.attr("type", showing ? "password" : "text");
  $(this).text(showing ? "SHOW" : "HIDE");
});
$("#authForm").on("submit", function(event) {
  event.preventDefault();
  const email = $("#authEmail").val().trim().toLowerCase();
  const password = $("#authPassword").val();
  const users = JSON.parse(localStorage.getItem("grandLineUsers")) || [];
  if (authMode === "register") {
    if (users.some(user => user.email === email)) { $("#authMessage").text("An account with this email already exists."); return; }
    users.push({name:$("#authName").val().trim(),email,password});
    localStorage.setItem("grandLineUsers", JSON.stringify(users));
    $("#authMessage").text("Registration successful. You can now log in.");
    authMode = "login"; updateAuthMode();
  } else {
    const user = users.find(item => item.email === email && item.password === password);
    if (!user) { $("#authMessage").text("Email or password is incorrect."); return; }
    localStorage.setItem("grandLineCurrentUser", JSON.stringify({name:user.name,email:user.email}));
    $("#authMessage").text(`Welcome aboard, ${user.name}!`);
    showToast("Welcome back, " + user.name);
    setTimeout(closeModal, 900);
  }
});
$("#checkoutBtn").on("click", function() {
  if (!cart.length) return;
  const currentUser = JSON.parse(localStorage.getItem("grandLineCurrentUser")) || {};
  $("#shipName").val(currentUser.name || "");
  $("#shipEmail").val(currentUser.email || "");
  const shipping = calculateTotal() >= 5000 ? 0 : 150;
  $("#checkoutItems").text(cart.reduce((sum,item) => sum + item.quantity,0));
  $("#checkoutShipping").text(money(shipping));
  $("#checkoutTotal").text(money(calculateTotal() + shipping));
  sessionStorage.setItem("checkoutStarted", "true");
  closeCart(); openModal("#checkoutModal");
});
$("#checkoutForm").on("submit", function(event) {
  event.preventDefault();
  const order = {
    customer:$("#shipName").val(), email:$("#shipEmail").val(), address:$("#shipAddress").val(),
    city:$("#shipCity").val(), phone:$("#shipPhone").val(),
    payment:$('input[name="payment"]:checked').val(),
    items:cart, total:calculateTotal() + (calculateTotal() >= 5000 ? 0 : 150),
    createdAt:new Date().toLocaleString()
  };
  // Store the latest demo order in this session only.
  sessionStorage.setItem("lastDemoOrder", JSON.stringify(order));
  cart = []; saveCart(); updateCart(); closeModal();
  showToast("Order placed! Thank you for shopping with us.");
  alert("ORDER CONFIRMED!\\n\\nThank you, " + order.customer + ".\\nPayment method: " + order.payment + "\\nTotal: " + money(order.total) + "\\n\\nThis is a frontend demo. No payment was processed.");
  sessionStorage.removeItem("checkoutStarted");
});

// Contact form is a frontend-only demonstration.
$("#contactForm").on("submit", function(event) {
  event.preventDefault();
  $("#contactMessage").text("Thanks! Your message has been recorded for this demo.");
  this.reset();
});

// Smooth scroll for same-page links using jQuery.
$('a[href^="#"]').on("click", function(event) {
  const target = $(this.getAttribute("href"));
  if (target.length) { event.preventDefault(); $("html, body").animate({scrollTop:target.offset().top - 65}, 450); }
});

let toastTimer;
const showToast = message => {
  $("#toastMessage").text(message).addClass("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("#toastMessage").removeClass("show"), 2200);
};

// Retrieve saved cart and wishlist when the page loads.
$(document).ready(() => {
  renderProducts();
  updateCart();
  const recentlyViewed = JSON.parse(sessionStorage.getItem("recentlyViewed")) || [];
  console.log("Recently viewed this session:", recentlyViewed);
  console.log("Cart restored from localStorage:", cart);
});