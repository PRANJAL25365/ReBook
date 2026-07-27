localStorage.removeItem("editBookIndex");
const form = document.getElementById("sellBookForm");
const editBookId = localStorage.getItem("editBookId");
console.log("editBookId =", editBookId);
async function loadBookForEdit() {

    if (!editBookId) return;

    try {

        const response = await fetch(`http://localhost:5000/books/${editBookId}`);

        const book = await response.json();
        console.log(editBookId);
        console.log(book);

        document.getElementById("bookTitle").value = book.title;
        document.getElementById("author").value = book.author;
        document.getElementById("category").value = book.category;
        document.getElementById("course").value = book.course;
        document.getElementById("subject").value = book.subject;
        document.getElementById("condition").value = book.condition;
        document.getElementById("description").value = book.description;
        document.getElementById("city").value = book.city;
        document.getElementById("price").value = book.price;
        document.getElementById("contact").value = book.contact;

        oldImage = book.image;

    } catch (error) {

        console.log(error);

    }

}

loadBookForEdit();
let oldImage = "";



form.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = document.getElementById("bookTitle");
    const price = document.getElementById("price");
    const contact = document.getElementById("contact");
    const author = document.getElementById("author");
    const category = document.getElementById("category");
    const course = document.getElementById("course");
    const subject = document.getElementById("subject");
    const condition = document.getElementById("condition");
    const description = document.getElementById("description");
    const city = document.getElementById("city");

    const titleError = document.getElementById("titleError");
    const priceError = document.getElementById("priceError");
    const contactError = document.getElementById("contactError");

    const successMessage = document.getElementById("successMessage");

    titleError.textContent = "";
    priceError.textContent = "";
    contactError.textContent = "";
    successMessage.textContent = "";

    title.classList.remove("input-error");
    price.classList.remove("input-error");
    contact.classList.remove("input-error");

    let valid = true;

    if (title.value.trim() === "") {
        titleError.textContent = "Book title is required.";
        title.classList.add("input-error");
        valid = false;
    }

    if (price.value.trim() === "") {
        priceError.textContent = "Price is required.";
        price.classList.add("input-error");
        valid = false;
    }

    if (contact.value.length !== 10) {
        contactError.textContent = "Enter a valid 10-digit mobile number.";
        contact.classList.add("input-error");
        valid = false;
    }

    if (valid) {

        const imageInput = document.getElementById("bookImage");
        const imageFile = imageInput.files[0];

        function saveBook(image) {
            const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

            const book = {
                title: title.value,
                author: author.value,
                category: category.value,
                course: course.value,
                subject: subject.value,
                condition: condition.value,
                description: description.value,
                city: city.value,
                price: price.value,
                contact: contact.value,
                image: image,

                ownerId: loggedInUser._id,

                ownerName: loggedInUser.name

            };

            // let books = JSON.parse(localStorage.getItem("books")) || [];

            // if (editBookIndex !== null) {

            //  books[editBookIndex] = book;

            //     localStorage.removeItem("editBookIndex");

            //  } else {

            //  books.push(book);

            // }

            // localStorage.setItem("books", JSON.stringify(books));
            console.log(book);
            alert(book.image);
            if (editBookId) {

                fetch(`http://localhost:5000/books/${editBookId}`, {
                        method: "PUT",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(book)
                    })
                    .then(response => response.json())
                    .then(data => {

                        console.log(data);

                        localStorage.removeItem("editBookId");

                        successMessage.textContent = "🎉 Book Updated Successfully!";

                        setTimeout(function() {
                            window.location.href = "browse.html";
                        }, 1000);

                    })
                    .catch(error => {
                        console.log(error);
                    });


            } else {
                fetch("http://localhost:5000/books", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(book)
                    })
                    .then(response => response.json())
                    .then(data => {
                        console.log(data);
                    })
                    .catch(error => {
                        console.log(error);
                    });

                successMessage.textContent = "🎉 Book listed successfully!";

                form.reset();
                setTimeout(function() {
                    window.location.href = "browse.html";
                }, 1000);

            }
        }
        const reader = new FileReader();

        reader.onload = function() {

            saveBook(reader.result);

        };

        if (imageFile) {

            reader.readAsDataURL(imageFile);

        } else {

            if (editBookId) {

                saveBook(oldImage);

            } else {

                alert("Please upload a book image.");

            }
        }
    }

});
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