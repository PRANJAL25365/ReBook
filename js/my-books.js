const userBooks = document.getElementById("userBooks");

const loginLink = document.getElementById("loginLink");
const profileSection = document.getElementById("profileSection");
const userName = document.getElementById("userName");
const profileBtn = document.getElementById("profileBtn");
const profileDropdown = document.getElementById("profileDropdown");
const logoutBtn = document.getElementById("logoutBtn");

const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

if (loggedInUser) {

    loginLink.style.display = "none";

    profileSection.style.display = "block";

    userName.textContent = loggedInUser.name;

}

profileBtn.addEventListener("click", function() {

    if (profileDropdown.style.display === "block") {

        profileDropdown.style.display = "none";

    } else {

        profileDropdown.style.display = "block";

    }

});

logoutBtn.addEventListener("click", function() {

    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("editBookId");

    window.location.href = "login.html";

});

window.addEventListener("click", function(event) {

    if (!profileSection.contains(event.target)) {

        profileDropdown.style.display = "none";

    }

});

let books = [];
async function loadBooks() {

    try {

        const response = await fetch("http://localhost:5000/books");

        books = await response.json();
        const myBooks = books.filter(function(book) {

            return book.ownerId === loggedInUser._id;

        });
        console.log("Logged In User ID:", loggedInUser._id);

        books.forEach(function(book) {
            console.log("Book Owner ID:", book.ownerId);
        });

        console.log(myBooks);
        userBooks.innerHTML = "";

        myBooks.forEach(function(book, index) {

            userBooks.innerHTML += `
        <div class="book-card">

            <div class="book-image">
                <img src="${book.image}" alt="${book.title}">
            </div>

            <h3>${book.title}</h3>

            <p class="author">Contact : ${book.contact}</p>

            <p class="price">₹${book.price}</p>

            <div class="book-actions">

    <button onclick="viewBook('${book._id}')">
        View Details
    </button>

    <button onclick="editBook('${book._id}')">
        Edit
    </button>

    <button class="delete-btn" onclick="deleteBook('${book._id}')">
        Delete
    </button>

</div>

        </div>
    `;

        });

        console.log(myBooks.length);

        console.log(books);

    } catch (error) {

        console.log(error);

    }

}
loadBooks();

function editBook(bookId) {

    localStorage.setItem("editBookId", bookId);

    window.location.href = "sell-book.html";

}
async function deleteBook(bookId) {

    const confirmDelete = confirm("Are you sure you want to delete this book?");


    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(`http://localhost:5000/books/${bookId}`, {
            method: "DELETE"
        });

        const data = await response.json();

        alert(data.message);

        loadBooks();

    } catch (error) {

        console.log(error);

    }

}

function viewBook(bookId) {

    window.location.href = `book-details.html?id=${bookId}`;

}