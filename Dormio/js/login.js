function adminLogin() {
    let id = document.getElementById("adminID").value;
    let pass = document.getElementById("adminPass").value;

    // Set your admin ID & password
    if (id === "admin" && pass === "1234") {
        window.location.href = "admin-dashboard.html";
        return false;
    } else {
        alert("Incorrect Admin ID or Password");
        return false;
    }
}
function studentLogin() {
    let id = document.getElementById("studentID").value;
    let pass = document.getElementById("studentPass").value;

    // Set your student ID & password
    if (id === "student" && pass === "1234") {
        window.location.href = "student-dashboard.html";
        return false;
    } else {
        alert("Incorrect Student ID or Password");
        return false;
    }
}
function parentLogin() {
    let id = document.getElementById("parentID").value;
    let pass = document.getElementById("parentPass").value;

    // Your parent ID and password
    if (id === "parent" && pass === "1234") {
        window.location.href = "parent-dashboard.html";
        return false;
    } else {
        alert("Incorrect Parent ID or Password");
        return false;
    }
}
