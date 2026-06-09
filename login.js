const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", () => {

    const email =
        document.getElementById("email").value;

    const password =
        document.getElementById("password").value;

     const emailError = document.getElementById("emailError");

    const passwordError = document.getElementById("passwordError");  
    const loginError = document.getElementById("loginError");  

    const user =
        JSON.parse(
            localStorage.getItem("user")
        );

    if (
        user &&
        email === user.email &&
        password === user.password
    ) {

        localStorage.setItem(
            "isLoggedIn",
            "true"
        );

        window.location.href =
            "index.html";
    }

    else if (
        email !==  user.email&&
        password !== user.password
    ) {

        loginError.textContent =
            "Invalid Credentials";

        return;
    }

    else if (email !== user.email) {

        emailError.textContent =
            "Invalid Email";

        return;
    }

    else if (password !== user.password) {

        passwordError.textContent =
            "Invalid Password";

        return;
    }
    else {

        loginError.textContent =
            "No account found. Please sign up.";
    }

});

const signupBtn = document.getElementById("signupBtn");

signupBtn.addEventListener("click", () => {

    window.location.href =
        "signup.html";

});


