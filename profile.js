const user =
    JSON.parse(
        localStorage.getItem("user")
    );

const editBtn =document.getElementById("editBtn");

if(user){

    document.getElementById("username").value =
        user.username;

    document.getElementById("email").value =
        user.email;

    document.getElementById("phone").value =
        user.phone;
}


editBtn
.addEventListener("click", () => {
    if(editBtn.innerText === "Edit"){
         document.getElementById("username")
        .disabled = false;

    document.getElementById("email")
        .disabled = false;

    document.getElementById("phone")
        .disabled = false;
        editBtn.innerText = "Save";
    }
    else if(editBtn.innerText === "Save"){
        const updatedUser = {
            username:
                document.getElementById( "username").value,
            email:
                document.getElementById( "email").value,
            phone:
                document.getElementById( "phone").value
        };
        localStorage.setItem( "user",JSON.stringify(updatedUser)
     );
      
         window.location.href ="index.html";
  }

});

document.getElementById("closeBtn")
.addEventListener("click", () => {
    window.location.href =
        "index.html";



});