const createAccountBtn =
    document.getElementById("signupBtn");

createAccountBtn.addEventListener("click", () => {

    const username =
        document.getElementById("username").value;

    const email =
        document.getElementById("email").value;

    const phone =
        document.getElementById("phone").value;

    const password =
        document.getElementById("password").value;

    const user = {
        username,
        email,
        phone,
        password
    };

    localStorage.setItem(
        "user",
        JSON.stringify(user)
    );

    alert("Account Created Successfully");

    window.location.href =
        "login.html";

});

