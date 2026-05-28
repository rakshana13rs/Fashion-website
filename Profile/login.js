let continueBtn = document.getElementById("continue");

continueBtn.addEventListener("click", function () {

    let loginEmail = document.getElementById("email").value;
    let loginPassword = document.getElementById("password").value;

    let storedData = JSON.parse(localStorage.getItem("user"));

    if (
        storedData &&
        loginEmail === storedData.email &&
        loginPassword === storedData.password
    ) {

        alert("Login Successful");

        window.location.href = "../index.html";

    } else {

        alert("You have to signup first");
    }

});