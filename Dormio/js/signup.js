function signup() {
    const id = document.getElementById("userID").value;
    const name = document.getElementById("userName").value;
    const pass = document.getElementById("userPass").value;
    const type = document.getElementById("accountType").value;
    const adminKeyInput = document.getElementById("adminKey").value;

    let path = "";
    let redirectPage = "";

    if(type === "student") {
        path = "students/" + id;
        redirectPage = "student-login.html";
    } else if(type === "parent") {
        path = "parents/" + id;
        redirectPage = "parent-login.html";
    } else if(type === "admin") {
        const SECRET_ADMIN_KEY = "081706"; // replace with your own secret
        if(adminKeyInput !== SECRET_ADMIN_KEY) {
            alert("Invalid Admin Key! Only authorized users can create admin accounts.");
            return false;
        }
        path = "admins/" + id;
        redirectPage = "admin-login.html";
    } else {
        alert("Please select a valid account type!");
        return false;
    }

    firebase.database().ref(path).set({
        name: name,
        password: pass,
        role: type
    })
    .then(() => {
        alert(type.charAt(0).toUpperCase() + type.slice(1) + " Account Created!");
        window.location.href = redirectPage;
    })
    .catch(error => {
        alert("Error: " + error);
    });

    return false;
}
