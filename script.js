const products = [
  { 
    id: 1, 
    name: "Vivo Y300 Plus 5G Mobile Phone", 
    price: 21000, 
    img: "https://i.imgur.com/yourImage1.jpg" 
  },
  { 
    id: 2, 
    name: "Vivo T4R 5G", 
    price: 19499, 
    img: "https://i.imgur.com/yourImage2.jpg" 
  },
  { 
    id: 3, 
    name: "MDF Plain DIY Wooden Base", 
    price: 40, 
    img: "https://i.imgur.com/yourImage3.jpg" 
  },
  { 
    id: 4, 
    name: "Braided Polyester Macrame Rope", 
    price: 305, 
    img: "https://i.imgur.com/yourImage4.jpg" 
  },
  { 
    id: 5, 
    name: "BFP A4 Felt Sheets", 
    price: 146, 
    img: "https://i.imgur.com/yourImage5.jpg" 
  },
  { 
    id: 6, 
    name: "Colored Flat Elastic Thread", 
    price: 55, 
    img: "https://i.imgur.com/yourImage6.jpg" 
  },
];

const productList = document.getElementById("product-list");
const cartBtn = document.getElementById("cart-btn");
const cartModal = document.getElementById("cart-modal");
const closeCart = document.getElementById("close-cart");
const cartItems = document.getElementById("cart-items");
const totalAmount = document.getElementById("total-amount");
const cartCount = document.getElementById("cart-count");
const checkoutBtn = document.getElementById("checkout");
const shopNowBtn = document.getElementById("shop-now");

let cart = [];

// Load Products into page
function loadProducts() {
  products.forEach(prod => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
      <img src="${prod.img}" alt="${prod.name}">
      <div class="info">
        <h3>${prod.name}</h3>
        <p>₹${prod.price}</p>
        <button onclick="addToCart(${prod.id})">Add to Cart</button>
      </div>
    `;
    productList.appendChild(div);
  });
}

// Add product to cart
function addToCart(id) {
  const prod = products.find(p => p.id === id);
  if (prod) {
    cart.push(prod);
    updateCart();
  }
}

// Remove from cart
function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

// Update cart UI & totals
function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach((item, idx) => {
    total += item.price;
    const li = document.createElement("li");
    li.innerHTML = `${item.name} - ₹${item.price} <button onclick="removeFromCart(${idx})">x</button>`;
    cartItems.appendChild(li);
  });
  totalAmount.innerText = total;
  cartCount.innerText = cart.length;
}

// Cart modal open/close
cartBtn.addEventListener("click", () => {
  cartModal.style.display = "flex";
});
closeCart.addEventListener("click", () => {
  cartModal.style.display = "none";
});
window.addEventListener("click", e => {
  if (e.target === cartModal) cartModal.style.display = "none";
});

// Checkout
checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty.");
  } else {
    alert("Thank you for your purchase!");
    cart = [];
    updateCart();
    cartModal.style.display = "none";
  }
});

// Shop Now smooth scroll
shopNowBtn.addEventListener("click", () => {
  const productsSection = document.querySelector(".products");
  productsSection.scrollIntoView({ behavior: "smooth" });
});

// Initialize
loadProducts();
