// Grand Line Store - beginner-friendly frontend shopping demo
// Product images are loaded from Unsplash. Internet access is needed to display them.
const products = [
  {id:1,name:"Straw Hat Signature Hoodie",category:"Hoodies",price:2999,rating:4.8,reviews:120,tag:"BESTSELLER",description:"A black pullover hoodie with a bold Straw Hat crew emblem and detailed sleeve artwork.",image:"assets/straw-hat-hoodie.jpg",sizes:["S","M","L","XL"]},
  {id:2,name:"Straw Hat Crew Graphic Tee",category:"T-Shirts",price:1499,rating:4.7,reviews:95,tag:"POPULAR",description:"A relaxed cream tee featuring a colourful crew illustration for everyday wear.",image:"assets/crew-graphic-tee.jpg",sizes:["S","M","L","XL"]},
  {id:3,name:"Red Line Pirate Sneakers",category:"Shoes",price:5999,rating:4.9,reviews:80,tag:"LIMITED",description:"Red, white and black high-top sneakers with a pirate crew emblem.",image:"assets/red-pirate-sneakers.jpg",sizes:["7","8","9","10","11"]},
  {id:4,name:"Jolly Roger Crew Socks",category:"Socks",price:799,rating:4.6,reviews:70,tag:"",description:"Black crew socks decorated with small Straw Hat skull motifs.",image:"assets/skull-crew-socks.jpg",sizes:["Free Size"]},
  {id:5,name:"Red Straw Hat Cap",category:"Caps",price:999,rating:4.7,reviews:64,tag:"FAN FAVOURITE",description:"A bright red adjustable cap with an embroidered pirate skull emblem.",image:"assets/red-strawhat-cap.jpg",sizes:["Adjustable"]},
  {id:6,name:"Jolly Roger Pendant",category:"Accessories",price:1199,rating:4.5,reviews:42,tag:"",description:"A silver-tone crew pendant displayed on a chain, perfect for a fan collection.",image:"assets/jolly-roger-pendant.jpg",sizes:[]},
  {id:7,name:"Sunset Pirate Wanted Poster",category:"Posters",price:499,rating:4.8,reviews:110,tag:"BESTSELLER",description:"A vintage-inspired pirate adventure print for your bedroom or study wall.",image:"assets/wanted-poster copy.jpg",sizes:["A4","A3"]},
  {id:8,name:"Grand Line Wave Zip Hoodie",category:"Hoodies",price:3299,rating:4.7,reviews:51,tag:"NEW",description:"A black zip hoodie with dramatic blue ocean-wave artwork on the sleeves.",image:"assets/wave-zip-hoodie.jpg",sizes:["S","M","L","XL"]},
  {id:9,name:"Swordsman Green Graphic Tee",category:"T-Shirts",price:1699,rating:4.6,reviews:38,tag:"NEW",description:"A deep green oversized tee with a bold swordsman-inspired graphic.",image:"assets/swordsman-graphic-tee.jpg",sizes:["S","M","L","XL"]},
  {id:10,name:"Thousand Sunny Low-Top Shoes",category:"Shoes",price:6499,rating:4.8,reviews:29,tag:"",description:"White streetwear sneakers with red details and a small pirate crew emblem.",image:"assets/white-crew-sneakers.jpg",sizes:["7","8","9","10"]},
  {id:11,name:"Yellow Captain Bucket Hat",category:"Caps",price:1099,rating:4.6,reviews:31,tag:"",description:"A sunny yellow bucket hat featuring a simple Straw Hat crew emblem.",image:"assets/yellow-bucket-hat.jpg",sizes:["Free Size"]},
  {id:12,name:"Thousand Sunny Ship Keychain",category:"Accessories",price:899,rating:4.5,reviews:22,tag:"COLLECTIBLE",description:"A detailed miniature pirate ship keychain for your keys or backpack.",image:"assets/sunny-ship-keychain.jpg",sizes:[]},
  {id:13,name:"Jolly Roger Ceramic Mug",category:"Drinkware",price:699,rating:4.6,reviews:34,tag:"",description:"A glossy black mug with a bold yellow straw-hat skull emblem.",image:"assets/pirate-skull-mug.jpg",sizes:[]},
  {id:14,name:"Thousand Sunny Canvas Tote",category:"Bags",price:1299,rating:4.7,reviews:28,tag:"NEW",description:"A natural canvas tote printed with a colourful pirate ship illustration.",image:"assets/thousand-sunny-tote.jpg",sizes:[]},
  {id:15,name:"Captain Adventure Figure",category:"Collectibles",price:2499,rating:4.9,reviews:63,tag:"COLLECTOR'S PICK",description:"A dynamic straw-hat captain figure for your desk or anime collection shelf.",image:"assets/captain-figure.jpg",sizes:[]},
  {id:16,name:"Grand Line Treasure Map Print",category:"Posters",price:699,rating:4.9,reviews:56,tag:"",description:"A framed nautical map print inspired by the legendary routes of the Grand Line.",image:"assets/grand-line-map-print.jpg",sizes:["A4","A3"]}
 ];
 
 let cart = JSON.parse(localStorage.getItem("grandLineCart")) || [];
 let currentCategory = "All";
 let authMode = "login";
 let wishlist = JSON.parse(localStorage.getItem("grandLineWishlist")) || [];
 
 // sessionStorage helpers: data lasts only until this browser tab is closed.
 const saveSession = (key, value) => sessionStorage.setItem(key, JSON.stringify(value));
 const loadSession = (key, fallback) => {
   try { return JSON.parse(sessionStorage.getItem(key)) || fallback; }
   catch (error) { return fallback; }
 };

 // Remember the selected category, search text and sort order.
 const saveViewState = () => saveSession("grandLineView", {
   category: currentCategory,
   search: $("#searchInput").val() || "",
   sort: $("#sortSelect").val()
 });
 const restoreViewState = () => {
   const view = loadSession("grandLineView", null);
   if (!view) return;
   currentCategory = view.category;
   $("#searchInput").val(view.search);
   $("#sortSelect").val(view.sort);
   $(".filter-pill").removeClass("active");
   $(`.filter-pill[data-category="${currentCategory}"]`).addClass("active");
 };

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
   saveViewState();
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
   restoreCheckoutDraft();
   sessionStorage.setItem("checkoutStarted", "true");
   closeCart(); openModal("#checkoutModal");
 });
 // Keep what the shopper has typed in the checkout form, even after a refresh.
 $("#checkoutForm").on("input change", () => saveSession("grandLineCheckoutDraft", {
   name:$("#shipName").val(), email:$("#shipEmail").val(), address:$("#shipAddress").val(),
   city:$("#shipCity").val(), phone:$("#shipPhone").val(),
   payment:$('input[name="payment"]:checked').val()
 }));
 const restoreCheckoutDraft = () => {
   const draft = loadSession("grandLineCheckoutDraft", null);
   if (!draft) return;
   $("#shipName").val(draft.name);
   $("#shipEmail").val(draft.email);
   $("#shipAddress").val(draft.address);
   $("#shipCity").val(draft.city);
   $("#shipPhone").val(draft.phone);
   if (draft.payment) $(`input[name="payment"][value="${draft.payment}"]`).prop("checked", true);
 };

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
   sessionStorage.removeItem("grandLineCheckoutDraft");
   this.reset();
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
   restoreViewState(); // must run before renderProducts()
   renderProducts();
   updateCart();
   const recentlyViewed = JSON.parse(sessionStorage.getItem("recentlyViewed")) || [];
   console.log("Recently viewed this session:", recentlyViewed);
   console.log("Cart restored from localStorage:", cart);
 });