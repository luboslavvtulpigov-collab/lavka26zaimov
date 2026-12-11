
let products = JSON.parse(localStorage.getItem("products")) || [
    { id: 1, name: "Продукт 1", price: 5.50, stock: 20 },
    { id: 2, name: "Продукт 2", price: 8.00, stock: 15 },
    { id: 3, name: "Продукт 3", price: 12.00, stock: 10 }
];

let orders = JSON.parse(localStorage.getItem("orders")) || [
    { id: 1001, customer: "Иван Иванов", total: 25, status: "Завършена" },
    { id: 1002, customer: "Мария Петрова", total: 40, status: "В обработка" }
];

let customers = JSON.parse(localStorage.getItem("customers")) || [
    { name: "Иван Иванов", phone: "0888123456" },
    { name: "Мария Петрова", phone: "0899123456" }
];

function saveData() {
    localStorage.setItem("products", JSON.stringify(products));
    localStorage.setItem("orders", JSON.stringify(orders));
    localStorage.setItem("customers", JSON.stringify(customers));
}

function renderProducts() {
    document.getElementById("products-list").innerHTML =
        products.map(p => `
        <tr>
            <td>${escapeHTML(p.name)}</td>
            <td>${p.price.toFixed(2)} лв.</td>
            <td>${p.stock}</td>
            <td>
                <button class="delete" onclick="deleteProduct(${p.id})">
                    Изтрий
                </button>
            </td>
        </tr>
    `).join("");

    document.getElementById("total-products").textContent = products.length;
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function showProductForm() {
    document.getElementById("product-form").classList.toggle("hidden");
}

function addProduct() {
    const name = document.getElementById("product-name").value.trim();
    const price = Number(document.getElementById("product-price").value);
    const stock = Number(document.getElementById("product-stock").value);

    if (!name || !Number.isFinite(price) || price < 0 ||
        !Number.isInteger(stock) || stock < 0) {
        alert("Моля, въведете валидни данни!");
        return;
    }

    products.push({
        id: Date.now(),
        name,
        price,
        stock
    });

    saveData();
    renderProducts();

    document.getElementById("product-name").value = "";
    document.getElementById("product-price").value = "";
    document.getElementById("product-stock").value = "";
    document.getElementById("product-form").classList.add("hidden");
}

function deleteProduct(id) {
    if (!confirm("Сигурни ли сте, че искате да изтриете продукта?")) return;

    products = products.filter(p => p.id !== id);
    saveData();
    renderProducts();
}

function renderOrders() {
    document.getElementById("orders-list").innerHTML =
        orders.map(o => `
        <tr>
            <td>#${o.id}</td>
            <td>${escapeHTML(o.customer)}</td>
            <td>${Number(o.total).toFixed(2)} лв.</td>
            <td>${escapeHTML(o.status)}</td>
        </tr>
    `).join("");

    document.getElementById("total-orders").textContent = orders.length;

    const total = orders.reduce((sum, o) =>
        sum + Number(o.total), 0);

    document.getElementById("total-sales").textContent =
        total.toFixed(2) + " лв.";

    document.getElementById("finance-total").textContent =
        total.toFixed(2) + " лв.";
}

function renderCustomers() {
    document.getElementById("customers-list").innerHTML =
        customers.map(c => `
        <tr>
            <td>${escapeHTML(c.name)}</td>
            <td>${escapeHTML(c.phone)}</td>
        </tr>
    `).join("");

    document.getElementById("total-customers").textContent =
        customers.length;
}

document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();

        document.querySelectorAll("nav a").forEach(a =>
            a.classList.remove("active"));

        document.querySelectorAll(".page").forEach(p =>
            p.classList.remove("active-page"));

        link.classList.add("active");

        const page = link.dataset.page;
        document.getElementById(page).classList.add("active-page");

        const titles = {
            dashboard: "Табло",
            products: "Продукти",
            orders: "Поръчки",
            customers: "Клиенти",
            finance: "Финанси"
        };

        document.getElementById("page-title").textContent =
            titles[page];
    });
});

function initChart() {
    const canvas = document.getElementById("salesChart");

    new Chart(canvas, {
        type: "bar",
        data: {
            labels: ["Пон", "Вт", "Ср", "Чет", "Пет", "Съб", "Нед"],
            datasets: [{
                label: "Продажби (лв.)",
                data: [120, 190, 150, 250, 180, 300, 220],
                backgroundColor: "#e77ca3",
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });
}

function init() {
    saveData();
    renderProducts();
    renderOrders();
    renderCustomers();
    initChart();
}

init();
