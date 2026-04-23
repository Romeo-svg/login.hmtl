function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "Welcome" && pass === "1234") {
        alert("Login successful!");
    } else {
        document.getElementById("error").innerText = "Invalid username or password";
    }
}