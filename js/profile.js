const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

const loginLink = document.getElementById("loginLink");
const profileSection = document.getElementById("profileSection");
const userName = document.getElementById("userName");
const profileBtn = document.getElementById("profileBtn");
const profileDropdown = document.getElementById("profileDropdown");
const logoutBtn = document.getElementById("logoutBtn");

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
const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");

if (loggedInUser) {

    profileName.textContent = loggedInUser.name;

    profileEmail.textContent = loggedInUser.email;

}
async function loadProfileStats() {

    try {

        const response = await fetch("http://localhost:5000/books");

        const books = await response.json();

        const listedBooks = document.getElementById("listedBooks");
        const soldBooks = document.getElementById("soldBooks");
        const purchasedBooks = document.getElementById("purchasedBooks");

        const myBooks = books.filter(function(book) {

            return book.ownerId === loggedInUser._id;

        });

        const sold = myBooks.filter(function(book) {

            return book.status === "Sold";

        });

        const purchased = books.filter(function(book) {

            return book.buyerId === loggedInUser._id;

        });

        listedBooks.textContent = myBooks.length;
        soldBooks.textContent = sold.length;
        purchasedBooks.textContent = purchased.length;

    } catch (error) {

        console.log(error);

    }

}

loadProfileStats();