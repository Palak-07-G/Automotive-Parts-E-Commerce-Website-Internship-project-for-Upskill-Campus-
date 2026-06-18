document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");
  const productCards = document.querySelectorAll(".product-card");
  const shopNowBtn = document.getElementById("shopNowBtn");
  const viewMoreBtn = document.getElementById("viewMoreBtn");
  const productGrid = document.getElementById("productGrid");
  const favButtons = document.querySelectorAll(".fav-btn");
  const addToCartBtn = document.getElementById("addToCartBtn");

  // Search functionality (with fix to preserve flexbox layout)
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const searchValue = searchInput.value.toLowerCase().trim();

      productCards.forEach(card => {
        const productName = card.dataset.name.toLowerCase();
        if (productName.includes(searchValue)) {
          card.style.display = ""; // Reverts to stylesheet default (flex) instead of forcing block
        } else {
          card.style.display = "none";
        }
      });
    });
  }

  // Smooth scroll to product grid
  if (shopNowBtn && productGrid) {
    shopNowBtn.addEventListener("click", () => {
      productGrid.scrollIntoView({ behavior: "smooth" });
    });
  }

  // View more collection notification
  if (viewMoreBtn) {
    viewMoreBtn.addEventListener("click", () => {
      alert("Explore our full high-performance collection below. Use the search bar to filter parts.");
    });
  }

  // Initialize and manage Favourites lists
  let favourites = JSON.parse(localStorage.getItem("favourites")) || [];

  favButtons.forEach(button => {
    const card = button.closest(".product-card");
    if (card) {
      const productName = card.dataset.name;
      if (favourites.includes(productName)) {
        button.classList.add("active");
        button.textContent = "✔ Added";
      }
    }

    button.addEventListener("click", (e) => {
      e.preventDefault();
      const card = button.closest(".product-card");
      if (!card) return;
      const productName = card.dataset.name;

      if (!favourites.includes(productName)) {
        favourites.push(productName);
        localStorage.setItem("favourites", JSON.stringify(favourites));
        button.classList.add("active");
        button.textContent = "✔ Added";
      } else {
        favourites = favourites.filter(item => item !== productName);
        localStorage.setItem("favourites", JSON.stringify(favourites));
        button.classList.remove("active");
        button.textContent = "❤ Favourite";
      }
    });
  });

  // Add to cart feedback logic
  if (addToCartBtn) {
    addToCartBtn.addEventListener("click", () => {
      const qty = document.getElementById("qtySelect")?.value || 1;
      const title = document.getElementById("productDetailTitle")?.textContent || "product";
      alert(`Successfully added ${qty}x ${title} to your shopping cart!`);
    });
  }
});
