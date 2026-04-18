/* 📦 GET ORDER */
let order = JSON.parse(localStorage.getItem("currentOrder"));

if (order) {
    document.getElementById("orderID").innerText =
        "Order ID: " + order.id;
}

/* 🚚 TRACKING STEPS */
let steps = ["step1", "step2", "step3", "step4", "step5"];
let current = 0;

/* ANIMATION */
function updateTracker() {
    if (current < steps.length) {
        document.getElementById(steps[current]).classList.add("active");
        current++;
    } else {
        clearInterval(timer);
    }
}

/* RUN ANIMATION */
let timer = setInterval(updateTracker, 2000);

/* 🔍 TRACK ORDER */
function trackOrder() {
    let input = document.getElementById("trackInput").value;
    let order = JSON.parse(localStorage.getItem("currentOrder"));

    if (order && order.id === input) {
        alert("Order Found ✅");
    } else {
        alert("Invalid Order ID ❌");
    }
}

/* 📄 DOWNLOAD INVOICE (FIXED) */
function downloadInvoice() {
    console.log("Download clicked");

    if (!window.jspdf) {
        alert("jsPDF not loaded ❌");
        return;
    }

    const { jsPDF } = window.jspdf;

    let order = JSON.parse(localStorage.getItem("currentOrder"));

    if (!order) {
        alert("No order found ❌");
        return;
    }

    let doc = new jsPDF();

    let y = 20;

    doc.setFontSize(18);
    doc.text("ShopEasy Invoice", 20, y);

    y += 10;
    doc.setFontSize(12);
    doc.text("Order ID: " + order.id, 20, y);

    y += 8;
    doc.text("Date: " + order.date, 20, y);

    y += 10;
    doc.text("Items:", 20, y);

    let total = 0;
    y += 8;

    order.items.forEach((item, index) => {
        let line = `${index + 1}. ${item.title} (x${item.qty}) - ₹${item.price * item.qty}`;
        doc.text(line, 20, y);
        y += 8;
        total += item.price * item.qty;
    });

    y += 10;
    doc.setFontSize(14);
    doc.text("Total: ₹" + total, 20, y);

    y += 10;
    doc.setFontSize(10);
    doc.text("Thank you for shopping with ShopEasy ❤️", 20, y);

    doc.save("Invoice_" + order.id + ".pdf");
}