let continueBtn = document.getElementById("continue");

continueBtn.addEventListener("click", function () {

    let name = document.getElementById("name").value;
    let mobile = document.getElementById("mobile").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(name === "" || mobile === "" || email === "" || password === ""){
        alert("Please fill all fields");
        return;
    }

    let userData = {
        name: name,
        mobile: mobile,
        email: email,
        password: password
    };

    localStorage.setItem("user", JSON.stringify(userData));

    alert("Signup Successful");

    window.location.href = "login.html";
});