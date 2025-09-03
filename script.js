document.addEventListener("DOMContentLoaded", () => {
  const path = window.location.pathname.split("/").pop();
  const navLinks = document.querySelectorAll(".navbar a");

  navLinks.forEach(link => {
    if (link.getAttribute("href") === path) {
      link.classList.add("active");
    }
  });

  const searchInput = document.querySelector(".search-bar input");
  const searchBtn = document.querySelector(".search-bar button");

  const pageMap = {
    home: "index.html",
    about: "about.html",
    menu: "menu.html",
    gallery: "gallery.html",
    location: "location.html",
    reviews: "reviews.html",
    contact: "contact.html",
    orders: "orders.html"
  };

  // Sample dishes (you can expand this)
  const dishList = [
    "chicken biryani",
    "mutton biryani",
    "veg biryani",
    "egg biryani",
    "paneer biryani",
    "fish biryani"
  ];

  // Create result box below search bar
  const resultBox = document.createElement("div");
  resultBox.className = "search-results";
  document.querySelector(".search-bar").appendChild(resultBox);

  function displayDishResults(query) {
    const matches = dishList.filter(dish =>
      dish.toLowerCase().includes(query.toLowerCase())
    );

    if (matches.length > 0) {
      resultBox.innerHTML = "<ul>" + matches.map(d => `<li>${d}</li>`).join("") + "</ul>";
    } else {
      resultBox.innerHTML = "<p>No matching dishes found.</p>";
    }
  }

  searchBtn.addEventListener("click", () => {
    const query = searchInput.value.trim().toLowerCase();

    resultBox.innerHTML = ""; // Clear previous

    if (query === "") {
      alert("Please enter a search term.");
      return;
    }

    if (pageMap[query]) {
      window.location.href = pageMap[query];
    } else {
      displayDishResults(query);
    }
  });
});
