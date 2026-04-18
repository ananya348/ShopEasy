let cart = JSON.parse(localStorage.getItem("cart")) || [];
let user = JSON.parse(localStorage.getItem("user"));

/* USER DETAILS */
let user = JSON.parse(localStorage.getItem("user")) || {};

/* PREFILL DATA */
document.getElementById("name").value = user.name || "";
document.getElementById("phone").value = user.phone || "";
document.getElementById("address").value = user.address || "";

/* SAVE UPDATED DETAILS */
function saveDetails() {
    let updatedUser = {
        name: document.getElementById("name").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value,
        image: user.image || ""
    };

    localStorage.setItem("user", JSON.stringify(updatedUser));

    alert("Details updated successfully ✅");
}

/* ORDER SUMMARY */
let total = 0;
let orderDiv = document.getElementById("orderItems");

cart.forEach(item => {
    total += item.price * item.qty;

    orderDiv.innerHTML += `
    <div class="checkout-item">
      <span>${item.title} (x${item.qty})</span>
      <span>₹${item.price * item.qty}</span>
    </div>
  `;
});

document.getElementById("totalAmount").innerText = "Total: ₹" + total;