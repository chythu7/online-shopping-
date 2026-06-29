let productsContainer = document.getElementById("productsContainer");
let cartContainer = document.getElementById("cartContainer");
let cartItemsContainer = document.getElementById("cartItems");
let feedbackElement = document.getElementById("feedback");
let totalPriceElement = document.getElementById("totalPrice");
let clearCartbtn = document.getElementById("clearCart");
let sortbypricebtn = document.getElementById("sortbyprice");
let products = [
  { id: 1, name: "laptop", price: 60000 },
  { id: 2, name: "Ipad", price: 99000 },
  { id: 3, name: "Iphone", price: 80000 },
  { id: 4, name: "Macbook", price: 160000 },
  { id: 5, name: "Pencil", price: 20000 },
  { id: 6, name: "Charger", price: 500 },
];
//   {
//     id: 1,
//     name: "laptop",
//     price: 60000,
//   },
//   {
//     id: 2,
//     name: "Ipad",
//     price: 99000,
//   },
//   {
//     id: 3,
//     name: "Iphone",
//     price: 80000,
//   },
//   {
//     id: 4,
//     name: "Macbook",
//     price: 160000,
//   },
//   {
//     id: 5,
//     name: "Pencil",
//     price: 20000,
//   },
//   {
//     id: 6,
//     name: "Charger",
//     price: 7000,
//   },

let cart = [];
products.forEach(function (product) {
  let productRow = `
  <div class="product-row">
  <p>${product.name} - Rs. ${product.price}</p>
  <button onClick="addToCart(${product.id})">Add to cart</button>
  </div>
    `;
  productsContainer.insertAdjacentHTML("beforeend", productRow);
});

function addToCart(id) {
  //   console.log("add to cart clicked", id);

  let isProductAvailable = cart.some((product) => product.id === id);
  if (isProductAvailable) {
    updateUserFeedback(`already addded to the cart`, "error");
    return;
  }

  let productToAdd = products.find(function (product) {
    return product.id === id;
  });
  //   console.log(productToAdd);
  cart.push(productToAdd);
  console.log(cart);
  renderCartDetails();

  //   let { id: productId, name, price } = productToAdd;
  //   let cartItemRow = `
  //   <div class="product-row">
  //   <p>${name} - Rs. ${price}</p>
  //   <button onclick="removeFromCart(${id})">Remove</button>
  //   </div>
  //   `;
  //   cartContainer.insertAdjacentHTML("beforeend", cartItemRow);
  //   feedbackElement.textContent = `${name} added to the cart`;
  updateUserFeedback(`${productToAdd.name} is added to the cart`, "success");
}

function renderCartDetails() {
  cartItemsContainer.innerHTML = "";
  cart.forEach(function (product) {
    let { id, name, price } = product;
    let cartItemRow = `
   <div class="product-row">
   <p>${name} - Rs. ${price}</p>
   <button onclick="removeFromCart(${id})">Remove</button>
   </div>
   `;
    cartItemsContainer.insertAdjacentHTML("beforeend", cartItemRow);
  });

  let totalPrice = 0;
  console.log("cart", cart);
  //   for (let i = 0; i < cart.lenghth; i++) {
  // totalPrice = totalPrice + cart[i].price;
  //   }

  totalPrice = cart.reduce(function (acc, curProduct) {
    return acc + curProduct.price;
  }, 0);
  if (totalPriceElement) {
    totalPriceElement.textContent = `Rs. ${totalPrice}`;
  }
  //   document.getElementById("totalPrice").textContent = `Rs. ${totalPrice}`;
}

function removeFromCart(id) {
  console.log(id);
  let product = cart.find((product) => product.id === id);
  //   let updatedCart = cart.filter(function (product) {
  // return product.id !== id;
  //   });
  let productIndex = cart.findIndex((product) => product.id === id);
  cart.splice(productIndex, 1);
  //   console.log(updatedCart);
  //   cart = updatedCart;

  updateUserFeedback(`${product.name} is removed from the cart`);
  renderCartDetails();
}

let timerId;
function updateUserFeedback(msg, type) {
  clearTimeout(timerId);
  feedbackElement.style.display = "block";
  feedbackElement.style.background = type === "success" ? "green" : "red";
  feedbackElement.textContent = msg;

  timerId = setTimeout(function () {
    feedbackElement.style.display = "none";
  }, 3000);
}

clearCartbtn.addEventListener("click", () => {
  console.log("clear cart button");
  console.log("cart", cart);
  cart.length = 0;
  console.log(cart);
  renderCartDetails();
  updateUserFeedback("Cart is cleared", "success");
});

sortbypricebtn.addEventListener("click", () => {
  cart.sort(function (item1, item2) {
    return item1.price - item2.price;
  });
  renderCartDetails();
});
