// =================== INPUTS CHANGE ================
if (document.querySelectorAll(".input_placeholder_change").length > 0) {
  const inputs = document.querySelectorAll(".input_placeholder_change");
  inputs.forEach(function (input) {
    input.addEventListener("focus", function () {
      const newPlaceholder = input.getAttribute("data-input");
      setTimeout(function () {
        input.setAttribute("placeholder", newPlaceholder);
      }, 1000);
    });
  });
}

// =================== BUTTONS CHANGE ================
if (document.querySelectorAll(".btn-background-change").length > 0) {
  const buttons = document.querySelectorAll(".btn-background-change");
  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      buttons.forEach(function (b) {
        if (b === btn) {
          b.style.backgroundColor = "var(--secondary-color)";
        } else {
          b.style.backgroundColor = "";
        }
      });
    });
  });
}

// =================== SEARCH BOOKS ================
if (
  document.getElementById("bookSearch") &&
  document.querySelectorAll(".search_books_card").length > 0
) {
  const searchInput = document.getElementById("bookSearch");
  const cards = document.querySelectorAll(".search_books_card");
  searchInput.addEventListener("keyup", function () {
    const searchValue = searchInput.value.toLowerCase();
    cards.forEach(function (card) {
      const title = card.querySelector("h2").textContent.toLowerCase();
      const author = card.querySelector("p").textContent.toLowerCase();
      if (title.includes(searchValue) || author.includes(searchValue)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
}

// =================== SEARCH BOOKS PAGE IMAGE POST ================
if (document.querySelectorAll(".search_books_card").length > 0) {
  const cards = document.querySelectorAll(".search_books_card");
  cards.forEach(function (card) {
    card.addEventListener("click", function () {
      const imgSrc = card.querySelector("img").getAttribute("src");
      const headingText = card.querySelector("h2").textContent;
      const authorText = card.querySelector("p").textContent;
      localStorage.setItem("selectedBookImage", imgSrc);
      localStorage.setItem("selectedBookTitle", headingText);
      localStorage.setItem("selectedBookAuthor", authorText);
      window.location.href = "details.html";
    });
  });
}

// =================== DETAILS PAGE IMAGE GET ================
if (
  document.getElementById("details-page-get-image") &&
  document.getElementById("details-page-get-heading") &&
  document.getElementById("details-page-get-author")
) {
  const image = localStorage.getItem("selectedBookImage");
  const title = localStorage.getItem("selectedBookTitle");
  const author = localStorage.getItem("selectedBookAuthor");
  if (image) {
    document.getElementById("details-page-get-image").src = image;
  }
  if (title) {
    document.getElementById("details-page-get-heading").textContent = title;
  }
  if (author) {
    document.getElementById("details-page-get-author").textContent = author;
  }
}

// =================== BORROW PAGE IMAGE GET ================
if (
  document.getElementById("borrow-page-get-image") &&
  document.getElementById("borrow-page-get-heading") &&
  document.getElementById("borrow-page-get-author") 
) {
  const image = localStorage.getItem("selectedBookImage");
  const title = localStorage.getItem("selectedBookTitle");
  const author = localStorage.getItem("selectedBookAuthor");
  if (image) {
    document.getElementById("borrow-page-get-image").src = image;
  }
  if (title) {
    document.getElementById("borrow-page-get-heading").textContent = title;
  }
  if (author) {
    document.getElementById("borrow-page-get-author").textContent = author;
  }
}

// =================== BORROW DONE PAGE IMAGE GET ================
if (
  document.getElementById("borrow-done-page-get-image") &&
  document.getElementById("borrow-done-page-get-heading")
) {
  const image = localStorage.getItem("selectedBookImage");
  const title = localStorage.getItem("selectedBookTitle");
  if (image) {
    document.getElementById("borrow-done-page-get-image").src = image;
  }
  if (title) {
    document.getElementById("borrow-done-page-get-heading").textContent = title;
  }
}