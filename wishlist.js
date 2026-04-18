let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderWishlist() {
    let container = document.getElementById("wishlistContainer");
    container.innerHTML = "";

    if (wishlist.length === 0) {
        container.innerHTML = "<h3 style='padding:20px'>No items in wishlist 💔</h3>";
        return;
    }

    wishlist.forEach(item => {
        container.innerHTML += `
      <div class="card">
        <img src="${item.image}" height="100">
        <h4>${item.title}</h4>
        <p>₹ ${item.price}</p>

        <button onclick="addToCart(${item.id})">🛒 Add to Cart</button>
        <button onclick="removeFromWishlist(${item.id})">❌ Remove</button>
      </div>
    `;
    });
}

function addToCart(id) {
    let product = wishlist.find(p => p.id === id);

    let existing = cart.find(p => p.id === id);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    showToast("Added to cart 🛒");
}

function removeFromWishlist(id) {
    wishlist = wishlist.filter(p => p.id !== id);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    renderWishlist();
    showToast("Removed from wishlist 💔");
}

/* TOAST */
function showToast(msg) {
    let toast = document.createElement("div");
    toast.innerText = msg;

    toast.style.position = "fixed";
    toast.style.bottom = "20px";
    toast.style.left = "50%";
    toast.style.transform = "translateX(-50%)";
    toast.style.background = "linear-gradient(135deg,#6a11cb,#ff3cac)";
    toast.style.color = "white";
    toast.style.padding = "10px 20px";
    toast.style.borderRadius = "20px";

    document.body.appendChild(toast);

    setTimeout(() => toast.remove(), 2000);
}

renderWishlist();