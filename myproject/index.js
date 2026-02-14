// Load orders on page load
window.onload = loadOrders;

function bookService(serviceName) {

    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    let newOrder = {
        id: "ORD" + Date.now(),
        service: serviceName,
        status: "Booked",
        time: new Date().toLocaleString()
    };

    orders.push(newOrder);

    localStorage.setItem("orders", JSON.stringify(orders));

    alert(serviceName + " booked successfully!");

    loadOrders();
}

// Display orders
function loadOrders() {
    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    let orderList = document.getElementById("orderList");

    orderList.innerHTML = "";

    if (orders.length === 0) {
        orderList.innerHTML = "<p>No orders yet.</p>";
        return;
    }

    orders.forEach(order => {
        let div = document.createElement("div");
        div.className = "order-card";

        div.innerHTML = `
            <h4>${order.service}</h4>
            <p><strong>Order ID:</strong> ${order.id}</p>
            <p><strong>Status:</strong> ${order.status}</p>
            <p><strong>Time:</strong> ${order.time}</p>
        `;

        orderList.appendChild(div);
    });
}

// Smooth scroll
function scrollToServices() {
    document.getElementById("services").scrollIntoView({
        behavior: "smooth"
    });
}
