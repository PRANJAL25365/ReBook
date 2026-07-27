alert("signup.js loaded");
const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", async(e) => {
    console.log("Form Submitted");
    alert("Form Submitted");

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (!name || !email || !password || !confirmPassword) {
        alert("Please fill all required fields.");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    try {

        const response = await fetch("http://localhost:5000/signup", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name,
                email,
                password
            })

        });

        const data = await response.json();

        alert(data.message);

        if (response.ok) {

            signupForm.reset();

            // Login page par bhej denge (agar login.html hai)
            window.location.href = "login.html";

        }

    } catch (error) {

        alert("Something went wrong!");

        console.error(error);

    }

});