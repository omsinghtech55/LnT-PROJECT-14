// Theme
function initTheme() {
  if (localStorage.getItem("inovix-theme") === "dark") {
    document.body.classList.add("dark");
  }
  const btn = document.getElementById("themeBtn");
  if (btn) {
    btn.textContent = document.body.classList.contains("dark") ? "Light Mode" : "Dark Mode";
  }
}

function toggleTheme() {
  const dark = document.body.classList.toggle("dark");
  localStorage.setItem("inovix-theme", dark ? "dark" : "light");
  const btn = document.getElementById("themeBtn");
  if (btn) {
    btn.textContent = dark ? "Light Mode" : "Dark Mode";
  }
}

// Filters
let selectedCategory = "All";

function filterCategory(cat, btn) {
  selectedCategory = cat;
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  applyFilters();
}

function applyFilters() {
  const input = document.getElementById("searchInput");
  const query = input ? input.value.toLowerCase().trim() : "";
  const cards = document.querySelectorAll(".article-item");
  const resetBtn = document.getElementById("resetBtn");
  const countBadge = document.getElementById("articleCount");

  if (resetBtn) {
    if (query.length > 0 || selectedCategory !== "All") {
      resetBtn.classList.remove("hidden");
    } else {
      resetBtn.classList.add("hidden");
    }
  }

  let visible = 0;
  cards.forEach(card => {
    const cat = card.getAttribute("data-category") || "";
    const text = card.innerText.toLowerCase();
    const matchCat = selectedCategory === "All" || cat === selectedCategory;
    const matchText = text.includes(query);

    if (matchCat && matchText) {
      card.classList.remove("hidden");
      visible++;
    } else {
      card.classList.add("hidden");
    }
  });

  if (countBadge) {
    countBadge.textContent = `Showing ${visible} of ${cards.length} Articles`;
  }
}

function resetAllFilters() {
  selectedCategory = "All";
  const input = document.getElementById("searchInput");
  if (input) input.value = "";
  const firstBtn = document.querySelector(".filter-btn");
  filterCategory("All", firstBtn);
}

window.addEventListener("DOMContentLoaded", initTheme);