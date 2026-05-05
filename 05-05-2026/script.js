// LOGIN OTP
let generatedOTP;

function sendOTP(){
  generatedOTP = Math.floor(1000 + Math.random()*9000);
  alert("OTP: " + generatedOTP);
}

function verifyOTP(){
  let otp = document.getElementById("otp").value;

  if(otp == generatedOTP){
    window.location.href = "index.html";
  } else {
    alert("Invalid OTP");
  }
}

// CART
function addToCart(item){
 let cart = JSON.parse(localStorage.getItem("cart")) || [];
 cart.push(item);
 localStorage.setItem("cart", JSON.stringify(cart));
 alert(item + " added");
}

// SHOW CART
window.onload = function(){
 let list = document.getElementById("cartList");
 if(list){
   let cart = JSON.parse(localStorage.getItem("cart")) || [];
   cart.forEach(item=>{
     let li = document.createElement("li");
     li.textContent = item;
     list.appendChild(li);
   });
 }
}

// Products//

// PRODUCT DATA (30 ITEMS)
const products = [
  {name:"Rice", price:50, img:"https://static.vecteezy.com/system/resources/previews/037/349/469/non_2x/ai-generated-a-handful-of-long-grain-white-rice-spills-out-on-the-wooden-table-food-light-natural-colors-high-quality-ai-generative-photo.jpg"},
  {name:"Milk", price:30, img:"https://cdn.britannica.com/77/200377-050-4326767F/milk-splashing-glass.jpg"},
  {name:"Oil", price:120, img:"https://tse3.mm.bing.net/th/id/OIP.-PlnysvcMntDJr7om5iaYgHaEK?r=0&pid=ImgDet&w=474&h=266&rs=1&o=7&rm=3"},
  {name:"Sugar", price:40, img:"https://media.istockphoto.com/id/1287871932/photo/granulated-white-cane-sugar-in-a-sack-with-a-scoop.jpg?s=612x612&w=0&k=20&c=BTRAQen1dZVsLhOjSZV50mMCyGM1xz9y2nVHCmpWlhg="},
  {name:"Salt", price:20, img:"https://tse1.mm.bing.net/th/id/OIP.KkSRAu4rnOQ3MFoi1cuTSQHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"},
  {name:"Wheat", price:45, img:"https://images.pexels.com/photos/54084/wheat-grain-agriculture-seed-54084.jpeg?cs=srgb&dl=pexels-pixabay-54084.jpg&fm=jpg"},
  {name:"Tea", price:150, img:"https://5.imimg.com/data5/SELLER/Default/2022/2/JV/OE/YU/102528688/rose-flavoured-ctc-chai-1000x1000.jpg"},
  {name:"Coffee", price:200, img:"https://static.vecteezy.com/system/resources/thumbnails/041/879/461/small_2x/ai-generated-coffee-cup-and-coffee-beans-on-wooden-background-top-view-photo.jpeg"},
  {name:"Biscuits", price:25, img:"https://5.imimg.com/data5/IOS/Default/2025/4/502685985/UW/SE/LV/155543594/product-jpeg-1000x1000.png"},
  {name:"Chips", price:20, img:"https://static.vecteezy.com/system/resources/previews/020/473/336/non_2x/potato-chips-delicious-bbq-seasoning-spicy-for-crips-thin-slice-deep-fried-snack-fast-food-in-open-bag-photo.jpg"},
  {name:"Juice", price:60, img:"https://c8.alamy.com/comp/JX6A3J/poznan-poland-may-19-2017-global-soft-drink-market-is-dominated-by-JX6A3J.jpg"},
  {name:"Soap", price:35, img:"https://manage.healu360.com/uploads/2024/12/7c9215f0b25a389f65b56e7d7b678bc5.jpg"},
  {name:"Shampoo", price:120, img:"https://tse2.mm.bing.net/th/id/OIP.owNdxxAEWlGEvFCIrg-A1gHaFj?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"},
  {name:"Toothpaste", price:90, img:"https://bloggingheros.com/wp-content/uploads/2020/03/Dabur-Red-Toothpaste.jpg"},
  {name:"Detergent", price:220, img:"https://images.freekaamaal.com/featured_images/166424_BestLiquidDetergentinIndia(2).png"},
  {name:"Noodles", price:30, img:"https://tse1.mm.bing.net/th/id/OIP.UpY2I1TJOzDxsekTvzIodAHaLH?r=0&w=595&h=893&rs=1&pid=ImgDetMain&o=7&rm=3"},
  {name:"Pasta", price:80, img:"https://tse4.mm.bing.net/th/id/OIP.3qiOYdcpu2jl8G9ln1phLgHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"},
  {name:"Ketchup", price:110, img:"https://m.media-amazon.com/images/I/81YmfTGK+KL._SL1500_.jpg"},
  {name:"Bread", price:25, img:"https://tse3.mm.bing.net/th/id/OIP.w-9U0U8HEPwOwXz4ejNcKgHaEC?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"},
  {name:"Butter", price:180, img:"https://static.vecteezy.com/system/resources/thumbnails/026/543/961/small_2x/butter-in-the-kitchen-table-foodgraphy-ai-generated-photo.jpg"},
  {name:"Cheese", price:250, img:"https://cdn.pixabay.com/photo/2024/08/06/03/06/cheese-8948246_1280.jpg"},
  {name:"Eggs", price:70, img:"https://cdn.britannica.com/94/151894-050-F72A5317/Brown-eggs.jpg"},
  {name:"Chicken", price:220, img:"https://as1.ftcdn.net/v2/jpg/05/95/49/88/1000_F_595498850_Rbp5Ga4kS0RHV9gOy7NJCUYIBNSJCrr4.jpg"},
  {name:"Fish", price:300, img:"https://img.freepik.com/premium-photo/tuna-fish-meat_850377-648.jpg?w=2000"},
  {name:"Apples", price:120, img:"https://tse4.mm.bing.net/th/id/OIP.MtxXKJcrllFtPfeuSbGpRwHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"},
  {name:"Bananas", price:40, img:"https://images.pexels.com/photos/33203199/pexels-photo-33203199/free-photo-of-fresh-yellow-bananas-on-wooden-surface.jpeg?auto=compress&cs=tinysrgb&w=1600"},
  {name:"Oranges", price:90, img:"https://cdn.pixabay.com/photo/2023/05/07/01/11/orange-7975373_1280.jpg"},
  {name:"Tomatoes", price:35, img:"https://tse2.mm.bing.net/th/id/OIP.SOh3ufzAjFZikw-aevhMTgHaEJ?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"},
  {name:"Potatoes", price:30, img:"https://tse2.mm.bing.net/th/id/OIP.fobBf_7eOvyUncD_vGEEDQHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"},
  {name:"Onions", price:45, img:"https://static.vecteezy.com/system/resources/thumbnails/026/649/546/small_2x/ai-generated-ai-generative-many-organic-eco-healthy-onions-vegetables-marketing-promotion-food-market-background-graphic-art-photo.jpg"}
];

// LOAD PRODUCTS ONLY ON PRODUCTS PAGE
window.addEventListener("DOMContentLoaded", () => {
  const grid = document.querySelector(".product-grid");

  if(!grid) return; // prevents errors on other pages

  products.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>

      <div class="btn-group">
        <button class="buy-btn" onclick="buyNow('${p.name}', ${p.price})">Buy Now</button>
        <button class="cart-btn" onclick="addToCart('${p.name}')">Add</button>
      </div>
    `;

    grid.appendChild(card);
  });
});

// BUY NOW
function buyNow(name, price){
  alert("Buying " + name + " for ₹" + price);
}

// ADD TO CART (already used globally)
function addToCart(item){
 let cart = JSON.parse(localStorage.getItem("cart")) || [];
 cart.push(item);
 localStorage.setItem("cart", JSON.stringify(cart));
 alert(item + " added to cart");
}





// PRODUCT PRICES
const prices = {
  Rice:50, Milk:30, Oil:120, Sugar:40, Salt:20,
  Wheat:45, Tea:150, Coffee:200, Biscuits:25, Chips:20,
  Juice:60, Soap:35, Shampoo:120, Toothpaste:90,
  Detergent:220, Noodles:30, Pasta:80, Ketchup:110,
  Bread:25, Butter:180
};

// LOAD CART
window.addEventListener("DOMContentLoaded", () => {

  const list = document.getElementById("cartList");
  const totalDisplay = document.getElementById("totalPrice");

  if(!list) return;

  renderCart();
});

// RENDER CART FUNCTION
function renderCart(){
  const list = document.getElementById("cartList");
  const totalDisplay = document.getElementById("totalPrice");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  list.innerHTML = ""; // clear list
  let total = 0;

  cart.forEach((item, index)=>{
    let li = document.createElement("li");

    let price = prices[item] || 50;
    total += price;

    li.innerHTML = `
      ${item} - ₹${price}
      <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
    `;

    list.appendChild(li);
  });

  totalDisplay.textContent = total;
  window.cartTotal = total;
}

// REMOVE ITEM
function removeItem(index){
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.splice(index, 1); // remove item
  localStorage.setItem("cart", JSON.stringify(cart));

  renderCart(); // reload UI
}

// DISCOUNT
function applyDiscount(){
  let code = document.getElementById("coupon").value;

  if(code === "SAVE10"){
    window.cartTotal = window.cartTotal * 0.9;
    alert("10% Discount Applied");
  } else {
    alert("Invalid Coupon");
  }

  document.getElementById("totalPrice").textContent =
    Math.round(window.cartTotal);
}



// THEME TOGGLE
const toggleBtn = document.getElementById("themeToggle");

// Load saved theme
if(localStorage.getItem("theme") === "dark"){
  document.body.classList.add("dark-mode");
  toggleBtn.textContent = "☀️";
}

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if(document.body.classList.contains("dark-mode")){
    toggleBtn.textContent = "☀️";
    localStorage.setItem("theme", "dark");
  } else {
    toggleBtn.textContent = "🌙";
    localStorage.setItem("theme", "light");
  }
});



// AUTO LOAD CART (FOR CART PAGE + ADMIN PAGE)
function loadCartData(){
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const list = document.getElementById("cartList");
  const adminList = document.getElementById("adminCartList");
  const totalDisplay = document.getElementById("totalPrice");

  let total = 0;

  if(list){
    list.innerHTML = "";
  }

  if(adminList){
    adminList.innerHTML = "";
  }

  cart.forEach((item,index)=>{
    let price = prices[item] || 50;
    total += price;

    // CART PAGE
    if(list){
      let li = document.createElement("li");
      li.innerHTML = `
        ${item} - ₹${price}
        <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
      `;
      list.appendChild(li);
    }

    // ADMIN PAGE
    if(adminList){
      let li = document.createElement("li");
      li.textContent = item + " - ₹" + price;
      adminList.appendChild(li);
    }
  });

  if(totalDisplay){
    totalDisplay.textContent = total;
  }

  // ADMIN DATA
  let orders = document.getElementById("orders");
  let revenue = document.getElementById("revenue");

  if(orders) orders.textContent = cart.length;
  if(revenue) revenue.textContent = "₹" + total;
}

// RELOAD automatically
window.addEventListener("DOMContentLoaded", loadCartData);

// UPDATE after removing item
function removeItem(index){
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index,1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCartData(); // 🔥 reload instantly
}

// ADMIN DATA
let orders = document.getElementById("orders");
let revenue = document.getElementById("revenue");
let profitBox = document.getElementById("profit");

if(orders) orders.textContent = cart.length;
if(revenue) revenue.textContent = "₹" + total;

// PROFIT LOGIC (example: 20% profit margin)
let profit = total * 0.2;

if(profitBox) profitBox.textContent = "₹" + Math.round(profit);