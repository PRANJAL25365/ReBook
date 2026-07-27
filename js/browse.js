let books = [];
const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

async function loadBooks() {

    try {

        const response = await fetch("http://localhost:5000/books");

        books = await response.json();
        books = books.filter(function(book) {

            return book.status === "Available";

        });

        console.log(books);
        console.log(books[0]);
        console.log(books[0].image);

        console.log(books);

        userBooks.innerHTML = "";

        books.forEach(function(book, index) {
            let actionButtons = "";
            console.log("Book Owner:", book.ownerId);
            console.log("Logged In User:", loggedInUser._id);
            if (loggedInUser && book.ownerId === loggedInUser._id) {

                actionButtons = `
        <button onclick="viewBook(${index})">
            View Details
        </button>

        <button class="edit-btn" onclick="editBook(${index})">
            Edit
        </button>

        <button class="delete-btn" onclick="deleteBook(${index})">
            Delete
        </button>
    `;

            } else {

                actionButtons = `
        <button onclick="viewBook(${index})">
            View Details
        </button>

        <button class="buy-btn" onclick="buyBook('${book._id}')">
    Buy Now
</button>
    `;

            }

            userBooks.innerHTML += `
                <div class="book-card">
                    <div class="book-image">
                        <img src="${book.image}" alt="${book.title}">
                    </div>

                    <h3>${book.title}</h3>

                    <p class="author">Contact : ${book.contact}</p>

                    <p class="price">₹${book.price}</p>

                   <div class="book-actions">

    ${actionButtons}

</div>
                </div>
            `;

        });

    } catch (error) {

        console.log(error);

    }

}

const loginLink = document.getElementById("loginLink");

const profileSection = document.getElementById("profileSection");

const userName = document.getElementById("userName");


if (loggedInUser) {

    loginLink.style.display = "none";

    profileSection.style.display = "block";

    userName.textContent = loggedInUser.name;

}

const homeSearch = localStorage.getItem("homeSearch") || "";


const userBooks = document.getElementById("userBooks");

loadBooks();




const searchInput = document.getElementById("searchInput");
searchInput.value = homeSearch;
const categoryFilter = document.getElementById("categoryFilter");
const priceSort = document.getElementById("priceSort");

searchInput.addEventListener("keyup", function() {

    const bookCards = document.querySelectorAll(".book-card");

    const searchText = searchInput.value.toLowerCase();

    bookCards.forEach(function(card) {

        const cardText = card.textContent.toLowerCase();

        if (cardText.includes(searchText)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});
categoryFilter.addEventListener("change", function() {

    const selectedCategory = categoryFilter.value;

    const bookCards = document.querySelectorAll(".book-card");

    bookCards.forEach(function(card, index) {

        if (selectedCategory === "All") {

            card.style.display = "block";

        } else if (books[index].category === selectedCategory) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

});
priceSort.addEventListener("change", function() {

    let sortedBooks = [...books];

    if (priceSort.value === "lowToHigh") {

        sortedBooks.sort(function(a, b) {
            return Number(a.price) - Number(b.price);
        });

    } else if (priceSort.value === "highToLow") {

        sortedBooks.sort(function(a, b) {
            return Number(b.price) - Number(a.price);
        });

    }

    userBooks.innerHTML = "";

    sortedBooks.forEach(function(book, index) {

        userBooks.innerHTML += `
        <div class="book-card">

            <div class="book-image">
                <img src="${book.image}" alt="${book.title}">
            </div>

            <h3>${book.title}</h3>

            <p class="author">Contact : ${book.contact}</p>

            <p class="price">₹${book.price}</p>

            <div class="book-actions">

                <button onclick="viewBook(${index})">
                    View Details
                </button>

                <button class="edit-btn" onclick="editBook(${index})">
                    Edit
                </button>

                <button class="delete-btn" onclick="deleteBook(${index})">
                    Delete
                </button>

            </div>

        </div>
        `;

    });

});

async function deleteBook(index) {

    const confirmDelete = confirm("Are you sure you want to delete this book?");

    if (!confirmDelete) {
        return;
    }

    try {

        const bookId = books[index]._id;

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
if (homeSearch !== "") {

    const bookCards = document.querySelectorAll(".book-card");

    bookCards.forEach(function(card) {

        const cardText = card.textContent.toLowerCase();

        if (cardText.includes(homeSearch.toLowerCase())) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

    localStorage.removeItem("homeSearch");

}

function viewBook(index) {

    localStorage.setItem("selectedBook", JSON.stringify(books[index]));

    window.location.href = "book-details.html";

}

function editBook(index) {

    const bookId = books[index]._id;

    localStorage.setItem("editBookId", bookId);

    window.location.href = "sell-book.html";

}

async function buyBook(bookId) {

    const confirmBuy = confirm("Do you want to buy this book?");

    if (!confirmBuy) {
        return;
    }

    try {

        const response = await fetch(`http://localhost:5000/books/${bookId}/buy`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                buyerId: loggedInUser._id,

                buyerName: loggedInUser.name

            })

        });

        const data = await response.json();

        alert(data.message);

        loadBooks();

    } catch (error) {

        console.log(error);

    }

}
const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", function() {

    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("editBookId");

    window.location.href = "login.html";

});