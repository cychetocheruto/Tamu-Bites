let cart = [];

const cartToggle = document.getElementById("cart-toggle");
const cartSection = document.getElementById("cart-section");
const closeCart = document.getElementById("close-cart");

const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");

// Open shopping cart
cartToggle.addEventListener("click", () => {
    cartSection.classList.add("open");
});

// Close shopping cart
closeCart.addEventListener("click", () => {
    cartSection.classList.remove("open");
});

// Add food to cart
document.querySelectorAll(".add-button").forEach(button => {

    button.addEventListener("click", () => {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existingItem = cart.find(item => item.name === name);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCart();

    });

});

// Update shopping cart
function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach((item, index) => {

        const subtotal = item.price * item.quantity;

        total += subtotal;
        count += item.quantity;

        const row = document.createElement("div");
        row.className = "cart-row";

        const name = document.createElement("span");
        name.textContent =
            `${item.name} x ${item.quantity}`;

        const price = document.createElement("strong");
        price.textContent = `KSh ${subtotal}`;

        const remove = document.createElement("button");
        remove.textContent = "Remove";

        remove.addEventListener("click", () => {
            cart.splice(index, 1);
            updateCart();
        });

        row.append(name, price, remove);
        cartItems.appendChild(row);

    });

    const delivery = cart.length > 0 ? 150 : 0;

    cartCount.textContent = count;

    document.getElementById("cart-subtotal")
        .textContent = total;

    document.getElementById("cart-delivery-fee")
        .textContent = delivery;

    cartTotal.textContent = total + delivery;

}

   
// CHECKOUT FUNCTIONALITY

const checkoutButton = document.getElementById("checkout-button");
const checkoutSection = document.getElementById("checkout-section");
const checkoutItems = document.getElementById("checkout-items");

const foodTotal = document.getElementById("food-total");
const deliveryFee = document.getElementById("delivery-fee");
const grandTotal = document.getElementById("grand-total");

const checkoutForm = document.getElementById("checkout-form");
const backToCart = document.getElementById("back-to-cart");

const DELIVERY_FEE = 150;

// Open checkout
checkoutButton.addEventListener("click", () => {

    if (cart.length === 0) {
        alert("Please add food to your cart first!");
        return;
    }

    cartSection.classList.remove("open");
    checkoutSection.classList.add("open");

    displayCheckoutSummary();

});

// Display order summary
function displayCheckoutSummary() {

    checkoutItems.innerHTML = "";

    let total = 0;

    cart.forEach(item => {

        const subtotal = item.price * item.quantity;
        total += subtotal;

        const row = document.createElement("div");
        row.className = "checkout-item";

        const itemName = document.createElement("span");
        itemName.textContent =
            `${item.name} x ${item.quantity}`;

        const itemPrice = document.createElement("strong");
        itemPrice.textContent = `KSh ${subtotal}`;

        row.append(itemName, itemPrice);
        checkoutItems.appendChild(row);

    });

    foodTotal.textContent = total;
    deliveryFee.textContent = DELIVERY_FEE;
    grandTotal.textContent = total + DELIVERY_FEE;

}

// Return to cart
backToCart.addEventListener("click", () => {

    checkoutSection.classList.remove("open");
    cartSection.classList.add("open");

});

// Submit order
checkoutForm.addEventListener("submit", (event) => {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        checkoutSection.classList.remove("open");
        return;
    }

    const customerName =
        document.getElementById("customer-name").value;

    const paymentMethod =
        document.getElementById("payment-method").value;

    const orderNumber = "TB" + Date.now();

    alert(
        "Thank you, " + customerName + "!\n\n" +
        "Your order has been received.\n" +
        "Order Number: " + orderNumber + "\n" +
        "Total: KSh " + grandTotal.textContent + "\n" +
        "Payment: " + paymentMethod
    );

    cart = [];
    updateCart();
    checkoutForm.reset();

    checkoutSection.classList.remove("open");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});