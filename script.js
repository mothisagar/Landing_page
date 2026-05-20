const products = [
  { id: 1, name: "Fresh Fruit Basket", category: "Daily Products", originalPrice: 24.99, discount: 25, image: "https://i.pinimg.com/736x/0d/9e/57/0d9e57dd61574a3c14f085dba2c67a2c.jpg" },
  { id: 2, name: "Organic Bread Pack", category: "Daily Products", originalPrice: 8.99, discount: 20, image: "https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=900&h=700&dpr=1" },
  { id: 19, name: "Farm Eggs Tray", category: "Daily Products", originalPrice: 6.99, discount: 18, image: "https://i.pinimg.com/1200x/7b/61/80/7b6180d318c4e7bb0d3b0b192d54389a.jpg" },
  { id: 20, name: "Fresh Milk Pack", category: "Daily Products", originalPrice: 4.49, discount: 15, image: "https://i.pinimg.com/736x/a7/24/04/a724040be383b8998f45c55442e26262.jpg" },
  { id: 21, name: "Whole Wheat Flour", category: "Daily Products", originalPrice: 5.99, discount: 12, image: "https://i.pinimg.com/736x/0f/26/07/0f26073069e67e15588e3f57050820e8.jpg" },
  { id: 22, name: "Rice Value Pack", category: "Daily Products", originalPrice: 12.99, discount: 22, image: "https://i.pinimg.com/1200x/1b/5f/cb/1b5fcb7dd2769b2017025ecf903b339a.jpg" },
  { id: 23, name: "Cooking Oil Bottle", category: "Daily Products", originalPrice: 9.99, discount: 19, image: "https://i.pinimg.com/736x/f1/c1/ca/f1c1cad377ceae44f010d74f5d90b4c1.jpg" },

  { id: 3, name: "Linen Beach Shirt", category: "Men's Outfits", originalPrice: 44.99, discount: 30, image: "https://i.pinimg.com/736x/e5/18/9e/e5189e276da9f82847c889b58fa1ee05.jpg" },
  { id: 4, name: "Summer Chino Shorts", category: "Men's Outfits", originalPrice: 39.99, discount: 35, image: "https://i.pinimg.com/736x/28/ca/92/28ca92e731d4979019301b1f933e02ee.jpg" },
  { id: 24, name: "Classic Polo Tee", category: "Men's Outfits", originalPrice: 29.99, discount: 25, image: "https://i.pinimg.com/736x/4d/6f/30/4d6f30a292058738c981bc30534e4cce.jpg" },
  { id: 25, name: "Denim Casual Jacket", category: "Men's Outfits", originalPrice: 64.99, discount: 32, image: "https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?auto=format&fit=crop&w=900&q=80" },
  { id: 26, name: "Slim Fit Jeans", category: "Men's Outfits", originalPrice: 49.99, discount: 27, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=80" },
  { id: 27, name: "Canvas Sneaker", category: "Men's Outfits", originalPrice: 54.99, discount: 29, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80" },
  { id: 28, name: "Beach Hat", category: "Men's Outfits", originalPrice: 19.99, discount: 20, image: "https://i.pinimg.com/1200x/2c/4d/ba/2c4dba0159e36eda11f6407b22c0f75d.jpg" },

  { id: 5, name: "Summer Floral Dress", category: "Women's Outfits", originalPrice: 59.99, discount: 40, image: "https://i.pinimg.com/1200x/dc/b1/11/dcb1111da96f6013859c33494a1ecb69.jpg" },
  { id: 6, name: "Sunset Maxi Skirt", category: "Women's Outfits", originalPrice: 49.99, discount: 28, image: "https://i.pinimg.com/736x/3b/14/7a/3b147a3160c9440f311c5a39dc1d638c.jpg" },
  { id: 29, name: "Lace Summer Top", category: "Women's Outfits", originalPrice: 34.99, discount: 26, image: "https://i.pinimg.com/1200x/ba/c9/47/bac9477e6e81e2ca5b730c7ff1630014.jpg" },
  { id: 30, name: "Light Denim Shorts", category: "Women's Outfits", originalPrice: 38.99, discount: 24, image: "https://i.pinimg.com/1200x/62/d5/46/62d546fb894cf8e2b980ada1dc2555e9.jpg" },
  { id: 31, name: "Boho Printed Kimono", category: "Women's Outfits", originalPrice: 45.99, discount: 31, image: "https://i.pinimg.com/1200x/bc/fb/f1/bcfbf1d347420fb255f92fa5607c44fc.jpg" },
  { id: 32, name: "Cotton Midi Dress", category: "Women's Outfits", originalPrice: 52.99, discount: 30, image: "https://i.pinimg.com/736x/2a/13/3a/2a133a77868fc34da26177ec7dd67c1a.jpg" },
  { id: 33, name: "Casual Summer Sandals", category: "Women's Outfits", originalPrice: 41.99, discount: 22, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80" },

  { id: 7, name: "Rainbow Play Set", category: "Kids", originalPrice: 29.99, discount: 22, image: "https://i.pinimg.com/1200x/df/e3/47/dfe34730db9fb0b33d624f2a8093331e.jpg" },
  { id: 8, name: "Mini Adventure Outfit", category: "Kids", originalPrice: 34.99, discount: 26, image: "https://i.pinimg.com/1200x/0e/dd/6d/0edd6d3932f81ef1b7ee0101e928ba23.jpg" },
  { id: 34, name: "Color Splash T-Shirt", category: "Kids", originalPrice: 18.99, discount: 20, image: "https://i.pinimg.com/736x/8d/00/23/8d0023dfc87674e42dd40e0626f2ef05.jpg" },
  { id: 35, name: "Cartoon Shorts Set", category: "Kids", originalPrice: 24.99, discount: 23, image: "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=900&q=80" },
  { id: 36, name: "Kids Sport Shoes", category: "Kids", originalPrice: 32.99, discount: 25, image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=80" },
  { id: 37, name: "Sun Cap for Kids", category: "Kids", originalPrice: 12.99, discount: 18, image: "https://i.pinimg.com/1200x/38/73/96/387396ed0d3816a028803b41a162b0c9.jpg" },
  { id: 38, name: "Kids Backpack", category: "Kids", originalPrice: 21.99, discount: 21, image: "https://i.pinimg.com/1200x/12/c2/3b/12c23bb470cd074fec421cb92af8f2c3.jpg" },

  { id: 9, name: "Rocket Builder Kit", category: "Toys", originalPrice: 27.99, discount: 33, image: "https://i.pinimg.com/1200x/4b/d3/b5/4bd3b5822a80ce535b49aa9847eac1b2.jpg" },
  { id: 10, name: "Soft Plush Bear", category: "Toys", originalPrice: 19.99, discount: 24, image: "https://i.pinimg.com/736x/ce/95/61/ce9561d6f7b882834f16513ba58914e6.jpg" },
  { id: 39, name: "Mini Racing Car", category: "Toys", originalPrice: 16.99, discount: 19, image: "https://i.pinimg.com/1200x/54/de/e4/54dee498873caec54d699a77e61a5b9c.jpg" },
  { id: 40, name: "Building Blocks Set", category: "Toys", originalPrice: 25.99, discount: 27, image: "https://i.pinimg.com/736x/4a/61/9b/4a619b122c23caa18675b3a75b781563.jpg" },
  { id: 41, name: "Space Puzzle Board", category: "Toys", originalPrice: 14.99, discount: 15, image: "https://i.pinimg.com/1200x/9d/42/d2/9d42d2c58a4ce79ca22c6fc2587e644a.jpg" },
  { id: 42, name: "Toy Dinosaur Pack", category: "Toys", originalPrice: 22.99, discount: 20, image: "https://i.pinimg.com/1200x/5e/15/45/5e15450661e54353fab79a69b088b68c.jpg" },
  { id: 43, name: "Remote Control Plane", category: "Toys", originalPrice: 49.99, discount: 34, image: "https://i.pinimg.com/1200x/c8/1d/2a/c81d2ab4c097148a6806f58ee52b891a.jpg" },

  { id: 11, name: "Chilled Cola", category: "Soft Drinks", originalPrice: 3.49, discount: 15, image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=900&q=80" },
  { id: 12, name: "Citrus Spark Soda", category: "Soft Drinks", originalPrice: 3.99, discount: 18, image: "https://i.pinimg.com/1200x/c7/0b/a1/c70ba137b284349482e1efb218bba0b3.jpg" },
  { id: 44, name: "Berry Blast Soda", category: "Soft Drinks", originalPrice: 3.79, discount: 16, image: "https://i.pinimg.com/1200x/5e/f4/71/5ef47119bcd44f90ec593d8e4a331a42.jpg" },
  { id: 45, name: "Lemon Ice Fizz", category: "Soft Drinks", originalPrice: 3.59, discount: 14, image: "https://i.pinimg.com/1200x/a7/05/4b/a7054b8af9689dcd50a1da675b23b955.jpg" },
  { id: 46, name: "Mango Cooler Can", category: "Soft Drinks", originalPrice: 4.29, discount: 20, image: "https://i.pinimg.com/1200x/11/c6/e6/11c6e63d3a18d4da043ee81456cd3380.jpg" },
  { id: 47, name: "Orange Pop", category: "Soft Drinks", originalPrice: 3.69, discount: 13, image: "https://i.pinimg.com/736x/31/b1/a4/31b1a4f2a6f07e5b5c9b157663ef9984.jpg" },
  { id: 48, name: "Mint Lime Soda", category: "Soft Drinks", originalPrice: 3.89, discount: 17, image: "https://i.pinimg.com/736x/f8/3c/e1/f83ce1d54ca76f4b822f4ee60d0a59d0.jpg" },

  { id: 13, name: "Dark Cocoa Bites", category: "Chocolates", originalPrice: 6.99, discount: 30, image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=900&q=80" },
  { id: 14, name: "Hazelnut Milk Chocolate", category: "Chocolates", originalPrice: 7.49, discount: 25, image: "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=900&q=80" },
  { id: 49, name: "Caramel Choco Cubes", category: "Chocolates", originalPrice: 8.49, discount: 22, image: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&w=900&q=80" },
  { id: 50, name: "Almond Crunch Chocolate", category: "Chocolates", originalPrice: 7.99, discount: 24, image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&w=900&q=80" },
  { id: 51, name: "White Choco Delights", category: "Chocolates", originalPrice: 6.79, discount: 18, image: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=900&q=80" },
  { id: 52, name: "Chocolate Truffle Box", category: "Chocolates", originalPrice: 11.99, discount: 28, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80" },
  { id: 53, name: "Cocoa Wafer Bars", category: "Chocolates", originalPrice: 5.99, discount: 20, image: "https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=900&q=80" },

  { id: 15, name: "Whey Protein Bar", category: "Protein Bars", originalPrice: 4.99, discount: 20, image: "https://i.pinimg.com/736x/f8/fd/2b/f8fd2bb7aeb652b97b9fc68a2053b23e.jpg" },
  { id: 16, name: "Gummy Protein Bar", category: "Protein Bars", originalPrice: 5.49, discount: 18, image: "https://i.pinimg.com/1200x/d7/ef/7c/d7ef7c16ceced89501b014ad54716631.jpg" },
  { id: 54, name: "Peanut Power Bar", category: "Protein Bars", originalPrice: 4.79, discount: 17, image: "https://i.pinimg.com/1200x/00/84/e4/0084e4f1735831b4a0f4260b037f44fb.jpg" },
  { id: 55, name: "Chocolate Oats Bar", category: "Protein Bars", originalPrice: 5.19, discount: 19, image: "https://i.pinimg.com/1200x/1c/90/33/1c903304ad3227cd532cfbfa38d28063.jpg" },
  { id: 56, name: "Berry Energy Bar", category: "Protein Bars", originalPrice: 5.29, discount: 21, image: "https://i.pinimg.com/736x/17/72/57/1772576ca65225fcdc18ea82670133e0.jpg" },
  { id: 57, name: "Coconut Crunch Bar", category: "Protein Bars", originalPrice: 4.89, discount: 16, image: "https://i.pinimg.com/1200x/98/ed/db/98eddbe26425a07179b9b8fe6f1b5d6b.jpg" },
  { id: 58, name: "Vanilla Nut Protein Bar", category: "Protein Bars", originalPrice: 5.59, discount: 22, image: "https://i.pinimg.com/736x/f3/38/20/f33820784397fa3b5a7d34e60a7f510f.jpg" },

  { id: 17, name: "Cooling Gel Eye Mask", category: "Health", originalPrice: 14.99, discount: 30, image: "https://i.pinimg.com/736x/8b/6d/9e/8b6d9e4d255a0817d955298798041e84.jpg" },
  { id: 18, name: "Hydration Tracker Bottle", category: "Health", originalPrice: 21.99, discount: 27, image: "https://i.pinimg.com/736x/80/ab/9f/80ab9f422e83eb1a37dfdd843e6fe285.jpg" },
  { id: 59, name: "Posture Support Belt", category: "Health", originalPrice: 26.99, discount: 25, image: "https://i.pinimg.com/736x/86/65/70/866570204631b2258dc8239d13a7b86f.jpg" },
  { id: 60, name: "Fitness Resistance Band", category: "Health", originalPrice: 18.99, discount: 23, image: "https://i.pinimg.com/1200x/7b/82/f0/7b82f045cb5b3be6b6d7f46a1c061b71.jpg" },
  { id: 61, name: "Digital Thermometer", category: "Health", originalPrice: 16.49, discount: 20, image: "https://i.pinimg.com/736x/a0/83/b1/a083b132f244870f638ec87215e685ea.jpg" },
  { id: 62, name: "Aroma Diffuser", category: "Health", originalPrice: 29.99, discount: 28, image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=80" },
  { id: 63, name: "Vitamin Organizer Box", category: "Health", originalPrice: 11.99, discount: 19, image: "https://i.pinimg.com/1200x/e1/ad/94/e1ad94f7447a0a01960284749c68b572.jpg" },
];

const grid = document.getElementById("productsGrid");
const categoryButtons = document.querySelectorAll(".category-btn");
const cartCount = document.getElementById("cartCount");
let cartItems = 0;

function formatCurrency(amount) {
  return `$${amount.toFixed(2)}`;
}

function finalPrice(originalPrice, discount) {
  return originalPrice * (1 - discount / 100);
}

function getFallbackImage(product) {
  const label = encodeURIComponent(product.name);
  return `https://via.placeholder.com/900x700/F9D423/874825?text=${label}`;
}

function createCardMarkup(product) {
  const discountedPrice = finalPrice(product.originalPrice, product.discount);
  const fallbackImage = getFallbackImage(product);
  return `
    <article class="product-card">
      <img class="product-image" src="${product.image}" data-fallback="${fallbackImage}" alt="${product.name}" loading="lazy">
      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <p class="product-category">${product.category}</p>
        <div class="price-row">
          <span class="original-price">${formatCurrency(product.originalPrice)}</span>
          <span class="discount-badge">${product.discount}% OFF</span>
          <span class="final-price">${formatCurrency(discountedPrice)}</span>
        </div>
        <button class="add-to-cart" data-product-id="${product.id}" type="button">Add to Cart</button>
      </div>
    </article>
  `;
}

function renderProducts(category = "All") {
  const filtered = category === "All"
    ? products
    : products.filter((product) => product.category === category);

  grid.classList.remove("fade-in");
  grid.innerHTML = filtered.map(createCardMarkup).join("");
  grid.querySelectorAll(".product-image").forEach((img) => {
    img.addEventListener("error", () => {
      const fallback = img.getAttribute("data-fallback");
      if (!fallback || img.src === fallback) return;
      img.src = fallback;
    });
  });

  requestAnimationFrame(() => {
    grid.classList.add("fade-in");
  });
}

function setActiveCategory(button) {
  categoryButtons.forEach((btn) => btn.classList.remove("active"));
  button.classList.add("active");
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.category || "All";
    setActiveCategory(button);
    renderProducts(category);
  });
});

grid.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  if (!target.classList.contains("add-to-cart")) return;

  cartItems += 1;
  cartCount.textContent = String(cartItems);
});

renderProducts();
