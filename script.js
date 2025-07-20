const products = [
  // 🔹 Fashion
  { name: "Men's T-Shirt", price: 499, category: "Fashion", img: "https://m.media-amazon.com/images/I/61EmpOqn1XL._AC_UL480_FMwebp_QL65_.jpg" },
  { name: "Women's Dress", price: 899, category: "Fashion", img: "https://m.media-amazon.com/images/I/61MwxbBTeAL._AC_UL480_FMwebp_QL65_.jpg" },
  { name: "Casual Shoes", price: 1299, category: "Fashion", img: "https://m.media-amazon.com/images/I/61oEUlltyiL._AC_UL480_FMwebp_QL65_.jpg" },
  { name: "Sunglasses", price: 599, category: "Fashion", img: "https://m.media-amazon.com/images/I/41KML+1HubL._AC_UL480_FMwebp_QL65_.jpg" },
  { name: "Wrist Watch", price: 1499, category: "Fashion", img: "https://m.media-amazon.com/images/I/71cvUQTUXpL._AC_UL480_FMwebp_QL65_.jpg" },
  { name: "Backpack", price: 799, category: "Fashion", img: "https://m.media-amazon.com/images/I/51-UFHPyYnL._AC_UY327_FMwebp_QL65_.jpg" },
  { name: "Jeans", price: 999, category: "Fashion", img: "https://m.media-amazon.com/images/I/61+uoXBMn6L._AC_UL480_FMwebp_QL65_.jpg" },
  { name: "Jacket", price: 1899, category: "Fashion", img: "https://m.media-amazon.com/images/I/61t8K6aYiFL._AC_UL480_FMwebp_QL65_.jpg" },
  { name: "Kurta Set", price: 1199, category: "Fashion", img: "https://m.media-amazon.com/images/I/7185vyQNA8L._AC_UL480_FMwebp_QL65_.jpg" },
  { name: "Cap/Hat", price: 299, category: "Fashion", img: "https://m.media-amazon.com/images/I/61oXH0-iKkL._AC_UL480_FMwebp_QL65_.jpg" },

  // 🔹 Electronics
  { name: "Bluetooth Headphones", price: 2499, category: "Electronics", img: "https://m.media-amazon.com/images/I/51CnDMbXZzL._AC_UY327_FMwebp_QL65_.jpg" },
  { name: "Smart LED Bulb", price: 399, category: "Electronics", img: "https://m.media-amazon.com/images/I/71dYPYCj5TL._AC_UL480_FMwebp_QL65_.jpg" },
  { name: "USB Flash Drive 64GB", price: 699, category: "Electronics", img: "https://m.media-amazon.com/images/I/61ERDR3tATL._AC_UY327_FMwebp_QL65_.jpg" },
  { name: "Wireless Keyboard", price: 1499, category: "Electronics", img: "https://m.media-amazon.com/images/I/61CXeOYjt5L._AC_UY327_FMwebp_QL65_.jpg" },
  { name: "Gaming Mouse", price: 899, category: "Electronics", img: "https://m.media-amazon.com/images/I/61pUCi4B6+L._AC_UY327_FMwebp_QL65_.jpg" },
  { name: "Laptop Cooling Pad", price: 1099, category: "Electronics", img: "https://m.media-amazon.com/images/I/71eM1Lx0CiL._AC_UY327_FMwebp_QL65_.jpg" },
  { name: "Portable Bluetooth Speaker", price: 1799, category: "Electronics", img: "https://m.media-amazon.com/images/I/81bNiiPk68L._AC_UY327_FMwebp_QL65_.jpg" },
  { name: "Ring Light", price: 999, category: "Electronics", img: "https://m.media-amazon.com/images/I/51q8y-lRpbL._AC_UY327_FMwebp_QL65_.jpg" },
  { name: "Power Bank 20000mAh", price: 1599, category: "Electronics", img: "https://m.media-amazon.com/images/I/6152wuhya7L._AC_UY327_FMwebp_QL65_.jpg" },
  { name: "Webcam HD", price: 1199, category: "Electronics", img: "https://m.media-amazon.com/images/I/61-K2lXmHQL._AC_UY327_FMwebp_QL65_.jpg" },

  // 🔹 Mobiles
  { name: "Redmi Note 13", price: 12999, category: "Mobiles", img: "https://m.media-amazon.com/images/I/61+Q6Rh3OQL._AC_UL320_.jpg" },
  { name: "Samsung Galaxy M14", price: 11499, category: "Mobiles", img: "https://m.media-amazon.com/images/I/81ZSn2rk9WL._AC_UL320_.jpg" },
  { name: "iPhone 13", price: 53999, category: "Mobiles", img: "https://m.media-amazon.com/images/I/71xb2xkN5qL._AC_UL320_.jpg" },
  { name: "OnePlus Nord CE 3", price: 24999, category: "Mobiles", img: "https://m.media-amazon.com/images/I/6175SlKKECL._AC_UY327_FMwebp_QL65_.jpg" },
  { name: "Realme Narzo N55", price: 8999, category: "Mobiles", img: "https://m.media-amazon.com/images/I/71xyJqUoxaL._AC_UY327_FMwebp_QL65_.jpg" },
  { name: "Motorola G73", price: 15999, category: "Mobiles", img: "https://m.media-amazon.com/images/I/81dl4dQY3BL._AC_UY327_FMwebp_QL65_.jpg" },
  { name: "POCO M6 Pro", price: 10499, category: "Mobiles", img: "https://m.media-amazon.com/images/I/51dGqSFNrDL._AC_UY327_FMwebp_QL65_.jpg" },
  { name: "iQOO Z9", price: 17999, category: "Mobiles", img: "https://m.media-amazon.com/images/I/61WZicN+coL._AC_UY327_FMwebp_QL65_.jpg" },
  { name: "Infinix Zero 5G", price: 12499, category: "Mobiles", img: "https://m.media-amazon.com/images/I/51wcBBIVYiL._AC_UY327_FMwebp_QL65_.jpg" },
  { name: "Nokia G42", price: 9499, category: "Mobiles", img: "https://m.media-amazon.com/images/I/71fqEnuWn2L._AC_UY327_FMwebp_QL65_.jpg" },

  // 🔹 Home & Kitchen
  { name: "Mixer Grinder", price: 3499, category: "Home", img: "https://m.media-amazon.com/images/I/614aB7YNyzL._AC_UY327_FMwebp_QL65_.jpg" },
  { name: "Electric Kettle", price: 999, category: "Home", img: "https://m.media-amazon.com/images/I/71IaxRaCESL._AC_UY327_FMwebp_QL65_.jpg" },
  { name: "Air Fryer", price: 5999, category: "Home", img: "https://m.media-amazon.com/images/I/71NZiryyhbL._AC_UY327_FMwebp_QL65_.jpg" },
  { name: "Rice Cooker", price: 2499, category: "Home", img: "https://m.media-amazon.com/images/I/618en5ltlzL._AC_UY327_FMwebp_QL65_.jpg" },
  { name: "Wall Clock", price: 499, category: "Home", img: "https://m.media-amazon.com/images/I/81z84B-oXaL._AC_UL480_FMwebp_QL65_.jpg" },
  { name: "Dinner Set", price: 1299, category: "Home", img: "https://m.media-amazon.com/images/I/719teJFwi9L._AC_UL480_FMwebp_QL65_.jpg" },
  { name: "Sofa Cover Set", price: 799, category: "Home", img: "https://m.media-amazon.com/images/I/7134KsVC-BL._AC_UL480_FMwebp_QL65_.jpg" },
  { name: "Curtain Set", price: 1399, category: "Home", img: "https://m.media-amazon.com/images/I/81gwOUTORrL._AC_UL480_FMwebp_QL65_.jpg" },
  { name: "Storage Rack", price: 1199, category: "Home", img: "https://m.media-amazon.com/images/I/71PW4KAx8yL._AC_UL480_FMwebp_QL65_.jpg" },
  { name: "Electric Chimney", price: 8499, category: "Home", img: "https://m.media-amazon.com/images/I/71d6xil-knL._AC_UY327_FMwebp_QL65_.jpg" },

  // 🔹 Today’s Sale
  { name: "LED Table Lamp - SALE", price: 349, category: "Sale", img: "https://m.media-amazon.com/images/I/61OriYmeJzL._AC_UL480_FMwebp_QL65_.jpg" },
  { name: "Air Purifier - SALE", price: 6999, category: "Sale", img: "https://m.media-amazon.com/images/I/71ipnrfS-1L._AC_UY327_FMwebp_QL65_.jpg" },
  { name: "Yoga Mat - SALE", price: 599, category: "Sale", img: "https://m.media-amazon.com/images/I/61+J--H8kHL._AC_UL480_FMwebp_QL65_.jpg" },
  { name: "Ceiling Fan - SALE", price: 1499, category: "Sale", img: "https://m.media-amazon.com/images/I/519s6txKiQL._AC_UY327_FMwebp_QL65_.jpg" },
  { name: "Wi-Fi Router - SALE", price: 1249, category: "Sale", img: "https://m.media-amazon.com/images/I/61bNk8zqjXL._AC_UY327_FMwebp_QL65_.jpg" },
  { name: "Iron Box - SALE", price: 799, category: "Sale", img: "https://m.media-amazon.com/images/I/51T1nHVTqYL._AC_UY327_FMwebp_QL65_.jpg" },
  { name: "USB Hub - SALE", price: 349, category: "Sale", img: "https://m.media-amazon.com/images/I/61tPYsj5cGL._AC_UY327_FMwebp_QL65_.jpg" },
  { name: "Dumbbells Pair - SALE", price: 1199, category: "Sale", img: "https://m.media-amazon.com/images/I/618Nlj8pN3L._AC_UL480_FMwebp_QL65_.jpg" },
  { name: "Cleaning Mop - SALE", price: 899, category: "Sale", img: "https://m.media-amazon.com/images/I/61oOfxkDp2L._AC_UL480_FMwebp_QL65_.jpg" },
  { name: "Foot Massager - SALE", price: 2999, category: "Sale", img: "https://m.media-amazon.com/images/I/51xFoH2R5qL._AC_UL480_FMwebp_QL65_.jpg" },
];


const productList = document.getElementById("productList");

function displayProducts(filtered) {
  productList.innerHTML = "";
  filtered.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart('${p.name}', ${p.price})">Add to Cart</button>
    `;
    productList.appendChild(card);
  });
}

function filterCategory(cat) {
  if (cat === "All") {
    displayProducts(products);
  } else {
    displayProducts(products.filter(p => p.category === cat));
  }
}

function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${name} added to cart!`);
}

document.getElementById("searchInput").addEventListener("input", e => {
  const searchTerm = e.target.value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(searchTerm));
  displayProducts(filtered);
});

window.onload = () => displayProducts(products);


