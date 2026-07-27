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
async function loadPurchaseHistory() {

    try {

        const response = await fetch("http://localhost:5000/books");

        const books = await response.json();

        const purchaseList = document.getElementById("purchaseList");

        const purchasedBooks = books.filter(function(book) {

            return book.buyerId === loggedInUser._id;

        });
        console.log("Logged In User:", loggedInUser);
        console.log("Purchased Books:", purchasedBooks);

        if (purchasedBooks.length === 0) {

            purchaseList.innerHTML = "<h2>You haven't purchased any books yet.</h2>";

            return;

        }

        purchaseList.innerHTML = "";

        purchasedBooks.forEach(function(book) {

            purchaseList.innerHTML += `

                <div class="purchase-card">

                    <img src="${book.image}" alt="${book.title}">

                    <div class="purchase-info">

                        <h3>${book.title}</h3>

                        <p><strong>Price:</strong> ₹${book.price}</p>

                        <p><strong>Seller:</strong> ${book.ownerName}</p>

                        <p><strong>Status:</strong> ${book.status}</p>

                    </div>

                </div>

            `;

        });

    } catch (error) {

        console.log(error);

    }

}

loadPurchaseHistory();