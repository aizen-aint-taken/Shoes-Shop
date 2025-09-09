let cart = [];

const addToCartButtons = document.querySelectorAll(".add-to-cart");

addToCartButtons.forEach(button => {
  button.addEventListener("click", (e) => {
    const productCard = e.target.closest(".product-card");
    const name = productCard.querySelector("h3").textContent;
    const price = productCard.querySelector("span.text-2xl").textContent;
    const image = productCard.querySelector("img").src;
    const product = { name, price, image };

    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${name} added to cart!`);
    console.log("Cart:", cart);
  });
});


const searchInput = document.getElementById("product-search");
const productCards = document.querySelectorAll(".product-card");

searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();

  productCards.forEach(card => {
    const name = card.dataset.name;
    if (name && (name.toLowerCase().includes(query) || query === "")) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});



  const mobileMenu = document.getElementById('mobileMenu');
  const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
  const openMobileMenuBtn = document.querySelector('[data-open-mobile-menu]');
  const closeMobileMenuBtn = document.getElementById('closeMobileMenu');

  // Open mobile menu
  openMobileMenuBtn?.addEventListener('click', () => {
    mobileMenu.classList.remove('translate-x-[-100%]');
    mobileMenu.classList.add('translate-x-0');
    mobileMenuOverlay.classList.remove('hidden');
  });

  // Close mobile menu
  const closeMenu = () => {
    mobileMenu.classList.remove('translate-x-0');
    mobileMenu.classList.add('translate-x-[-100%]');
    mobileMenuOverlay.classList.add('hidden');
  }

  closeMobileMenuBtn?.addEventListener('click', closeMenu);
  mobileMenuOverlay?.addEventListener('click', closeMenu);

