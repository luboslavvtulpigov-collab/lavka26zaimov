
let cart = [];

function addToCart(name, price) {
    let item = cart.find(product => product.name === name);

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();
}

function removeFromCart(name) {
    let item = cart.find(product => product.name === name);

    if (item) {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(product => product.name !== name);
        }
    }

    updateCart();
}

function updateCart() {
    let container = document.getElementById("cartItems");
    let total = 0;

    container.innerHTML = "";

    if (cart.length === 0) {
        container.innerHTML = "Все още няма продукти 💕";
    }

    cart.forEach(item => {
        let subtotal = item.price * item.quantity;
        total += subtotal;

        container.innerHTML += `
            <div class="cart-item">
                <span>
                    ${item.name} x${item.quantity}
                    – ${subtotal.toFixed(2)} лв.
                </span>
                <button onclick="removeFromCart('${item.name}')">
                    ➖
                </button>
            </div>
        `;
    });

    document.getElementById("total").textContent =
        total.toFixed(2);
}

function clearCart() {
    cart = [];
    updateCart();
}

function checkout() {
    if (cart.length === 0) {
        alert("Количката ти е празна! 💗");
        return;
    }

    let total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    alert(
        "Благодарим за поръчката! 🎀\n" +
        "Обща сума: " + total.toFixed(2) + " лв."
    );

    clearCart();
}
