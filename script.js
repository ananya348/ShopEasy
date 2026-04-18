
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let user = JSON.parse(localStorage.getItem("user")) || null;
let allProducts = [];

/* 🌙 LOAD THEME */
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

/* FETCH */
fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(data => {
        allProducts = data;
        displayProducts(data);
        displayCart();
        showUser();
    });

/* PRODUCTS */
function displayProducts(products) {
    let container = document.getElementById("products");
    container.innerHTML = "";

    products.forEach(p => {
        container.innerHTML += `
      <div class="card">
        <img src="${p.image}" height="100">
        <h4>${p.title}</h4>
        <p>₹ ${p.price}</p>
        <button onclick="addToCart(${p.id})">Add</button>
        <button onclick="openPopup(${p.id})">Quick View</button>
      
</button>
      </div>
    `;
    });
}

/* CART */
function addToCart(id) {
    let item = cart.find(p => p.id === id);
    if (item) item.qty++;
    else {
        let p = allProducts.find(x => x.id === id);
        cart.push({ ...p, qty: 1 });
    }
    displayCart();
}

function displayCart() {
    let div = document.getElementById("cart");
    div.innerHTML = "";

    let total = 0;

    cart.forEach(item => {
        total += item.price * item.qty;

        div.innerHTML += `
      <div class="cart-card">
        <img src="${item.image}" width="60">

        <div class="cart-info">
          <h4>${item.title}</h4>
          <p>₹ ${item.price}</p>

          <!-- QUANTITY CONTROLS -->
          <div class="qty-box">
            <button onclick="changeQty(${item.id}, -1)">-</button>
            <span>${item.qty}</span>
            <button onclick="changeQty(${item.id}, 1)">+</button>
          </div>

          <button class="remove-btn" onclick="removeItem(${item.id})">Remove ❌</button>
        </div>
      </div>
    `;
    });

    document.getElementById("total").innerText = "Total ₹" + total;
    document.getElementById("cart-count").innerText = cart.length;

    localStorage.setItem("cart", JSON.stringify(cart));
}

function changeQty(id, value) {
    let item = cart.find(p => p.id === id);

    if (!item) return;

    item.qty += value;

    if (item.qty <= 0) {
        cart = cart.filter(p => p.id !== id);
    }

    displayCart();
}

function removeItem(id) {
    cart = cart.filter(p => p.id !== id);
    displayCart();
}

/* USER */
function showUser(){
    if(!user) return;

    document.getElementById("userBox").innerHTML = `
    <img src="${user.image}" width="30" style="border-radius:50%">
    ${user.name}
  `;
}

/* CATEGORY */
function filterCategory(c){
    if(c==="all") return displayProducts(allProducts);
    displayProducts(allProducts.filter(p=>p.category.includes(c)));
}

/* SEARCH */
document.getElementById("search").addEventListener("input",(e)=>{
    let v = e.target.value.toLowerCase();
    displayProducts(allProducts.filter(p=>p.title.toLowerCase().includes(v)));
});

/* POPUP */
function openPopup(id){
    let p = allProducts.find(x=>x.id===id);

    document.getElementById("popup-body").innerHTML = `
    <img src="${p.image}" width="100%">
    <h3>${p.title}</h3>
    <p>₹ ${p.price}</p>
  `;

    document.getElementById("popup").style.display="block";
}

function closePopup(){
    document.getElementById("popup").style.display="none";
}

/* CAROUSEL */
let index = 0;
const slides = document.getElementById("slides");
const totalSlides = document.querySelectorAll(".slide").length;
const dotsContainer = document.getElementById("dots");

/* CREATE DOTS */
for (let i = 0; i < totalSlides; i++) {
    let dot = document.createElement("span");
    dot.onclick = () => goToSlide(i);
    dotsContainer.appendChild(dot);
}

function updateCarousel() {
    slides.style.transform = `translateX(-${index * 100}%)`;

    let dots = dotsContainer.children;
    for (let d of dots) d.classList.remove("active-dot");
    dots[index].classList.add("active-dot");
}

/* NEXT */
function nextSlide() {
    index = (index + 1) % totalSlides;
    updateCarousel();
}

/* PREVIOUS */
function prevSlide() {
    index = (index - 1 + totalSlides) % totalSlides;
    updateCarousel();
}

/* DOT CLICK */
function goToSlide(i) {
    index = i;
    updateCarousel();
}

/* AUTO SLIDE */
setInterval(nextSlide, 3000);

/* INIT */
updateCarousel();

/* 🌙 DARK MODE TOGGLE */
function toggleTheme() {
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        localStorage.setItem("theme","dark");
    } else {
        localStorage.setItem("theme","light");
    }
}
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

function toggleWishlist(id) {

    let item = wishlist.find(p => p.id === id);

    if (item) {
        wishlist = wishlist.filter(p => p.id !== id);
        showToast("Removed from wishlist 💔");
    } else {
        let product = allProducts.find(p => p.id === id);
        wishlist.push(product);
        showToast("Added to wishlist ❤️");
    }

    localStorage.setItem("wishlist", JSON.stringify(wishlist));
}
function applyFilters() {
    let gender = document.getElementById("genderFilter").value;
    let color = document.getElementById("colorFilter").value;
    let size = document.getElementById("sizeFilter").value;

    let filtered = allProducts.filter(p => {

        return (gender === "all" || p.category === gender) &&
            (color === "all" || p.color === color) &&
            (size === "all" || p.size === size);

    });

    displayProducts(filtered);
}