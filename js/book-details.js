const params = new URLSearchParams(window.location.search);

const bookId = params.get("id");
async function loadBook() {

    try {

        const response = await fetch(`http://localhost:5000/books/${bookId}`);

        const book = await response.json();

        document.getElementById("bookImage").src = book.image;
        document.getElementById("bookTitle").textContent = book.title;
        document.getElementById("bookPrice").textContent = "₹" + book.price;
        document.getElementById("bookAuthor").textContent = book.author;
        document.getElementById("bookCategory").textContent = book.category;
        document.getElementById("bookCourse").textContent = book.course;
        document.getElementById("bookSubject").textContent = book.subject;
        document.getElementById("bookCondition").textContent = book.condition;
        document.getElementById("bookDescription").textContent = book.description;
        document.getElementById("bookCity").textContent = book.city;
        document.getElementById("sellerContact").textContent = book.contact;

    } catch (error) {

        console.log(error);

    }

}

loadBook();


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