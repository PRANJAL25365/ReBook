const searchInput = document.getElementById("homeSearch");
const searchButton = document.getElementById("homeSearchBtn");

searchButton.addEventListener("click", function() {

    const text = searchInput.value.trim();

    if (text === "") {

        alert("Please enter a book name.");

        return;
    }

    localStorage.setItem("homeSearch", text);

    window.location.href = "browse.html";

});
// Logged In User

const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

const navButtons = document.getElementById("navButtons");
const profileSection = document.getElementById("profileSection");
const userName = document.getElementById("userName");

if (loggedInUser) {

    navButtons.style.display = "none";

    profileSection.style.display = "block";

    userName.textContent = loggedInUser.name;

}
const profileBtn = document.getElementById("profileBtn");
const profileDropdown = document.getElementById("profileDropdown");

profileBtn.addEventListener("click", () => {

    if (profileDropdown.style.display === "block") {

        profileDropdown.style.display = "none";

    } else {

        profileDropdown.style.display = "block";

    }

});
const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", () => {

    localStorage.removeItem("loggedInUser");

    window.location.href = "login.html";

});
async function loadFeaturedBooks() {

    try {

        const response = await fetch("http://localhost:5000/books");

        const books = await response.json();

        const featuredBooks = document.getElementById("featuredBooks");

        featuredBooks.innerHTML = "";

        books.slice(0, 6).forEach(function(book) {

            featuredBooks.innerHTML += `

                <div class="book-card">

                    <img src="${book.image}" alt="${book.title}">

                    <h3>${book.title}</h3>

                    <p>₹${book.price}</p>

                    <button onclick="viewBook('${book._id}')">
                        View Details
                    </button>

                </div>

            `;

        });

    } catch (error) {

        console.log(error);

    }

}

function viewBook(bookId) {

    window.location.href = "book-details.html?id=" + bookId;

}

loadFeaturedBooks();