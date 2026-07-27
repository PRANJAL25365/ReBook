const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async(e) => {

    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (!email || !password) {
        alert("Please fill all fields.");
        return;
    }

    try {

        const response = await fetch("http://localhost:5000/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email,
                password
            })

        });

        const data = await response.json();

        alert(data.message);

        if (response.ok) {

            localStorage.setItem("loggedInUser", JSON.stringify(data.user));

            window.location.href = "index.html";

        }

    } catch (error) {

        console.error(error);
        alert("Something went wrong!");

    }

});