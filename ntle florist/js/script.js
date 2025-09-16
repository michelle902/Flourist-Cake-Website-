document.addEventListener('DOMContentLoaded', function() {
    const shopButtons = document.querySelectorAll('button');

    shopButtons.forEach(button => {
        button.addEventListener('click', () => {
            alert('Button clicked!');
        });
    });
});

// Select all "Shop Now" buttons
const shopButtons = document.querySelectorAll('button');

// Add a click event listener to each button
shopButtons.forEach(button => {
    button.addEventListener('click', () => {
        alert('Thank you for shopping with Blossom & Bone Florals!');
    });
});

// Assuming you have a global cart array to store items
let cart = [];

function addToCart(item) {
    cart.push(item);
    localStorage.setItem('cart', JSON.stringify(cart));
    window.location.href = 'cart.html'; // Redirect to the cart page
}

// On the cart page, you can load the cart items:
window.onload = function() {
    const cartItems = JSON.parse(localStorage.getItem('cart')) || [];
    const cartSection = document.getElementById('cart-items');
    cartSection.innerHTML = '';

    if (cartItems.length === 0) {
        cartSection.innerHTML = '<p>Your cart is currently empty.</p>';
    } else {
        cartItems.forEach(item => {
            cartSection.innerHTML += `<p>${item}</p>`;
        });
    }
};



const product = {
    name: "Beautiful Flowers",
    description: "Fresh, Local Flowers for pick up in our Flower Shop, located in downtown Durham.",
    image: "images/flower1.jpg", 
    colors: ["Red", "Yellow", "Pink"], 
    price: 15.99
};


function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    window.location.href = 'cart.html';
}

function addToCart(productName) {
    const product = products.find(p => p.name === productName);
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${productName} has been added to your cart.`);
}

