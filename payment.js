let selectedMethod = "";

let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* SHOW ORDER SUMMARY */
let total = 0;
cart.forEach(i => total += i.price * i.qty);

document.getElementById("summary").innerHTML = `
  <h3>🧾 Order Summary</h3>
  <p>Total Items: ${cart.length}</p>
  <p><b>Total: ₹${total}</b></p>
`;

/* SELECT PAYMENT */
function selectPayment(method) {
    selectedMethod = method;

    let cards = document.querySelectorAll(".pay-card");
    cards.forEach(c => c.classList.remove("active"));

    event.target.closest(".pay-card").classList.add("active");
}

/* CONFIRM PAYMENT */

function generateOrderID() {
    return "ORD" + Date.now(); // unique ID
}

function confirmPayment() {
    if (!selectedMethod) {
        alert("Select payment method");
        return;
    }

    let orderID = generateOrderID();

    let order = {
        id: orderID,
        items: JSON.parse(localStorage.getItem("cart")) || [],
        date: new Date().toLocaleString(),
        status: "Placed"
    };

    localStorage.setItem("currentOrder", JSON.stringify(order));

    alert("Order Placed 🎉\nOrder ID: " + orderID);

    localStorage.removeItem("cart");

    window.location.href = "tracker.html";
}