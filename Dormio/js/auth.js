// -------------------- ADMIN LOGIN --------------------
function adminLogin() {
    const adminID = document.getElementById("adminID").value;
    const adminPass = document.getElementById("adminPass").value;

    db.ref("admins/" + adminID).get().then(snapshot => {
        if (!snapshot.exists()) { alert("Admin not found!"); return; }
        const data = snapshot.val();
        if (data.password === adminPass) {
            localStorage.setItem("userID", adminID);
            window.location.href = "dashboard.html";
        } else { alert("Incorrect Password!"); }
    });

    return false;
}

// -------------------- STUDENT LOGIN --------------------
function studentLogin() {
    const studentID = document.getElementById("studentID").value;
    const studentPass = document.getElementById("studentPass").value;

    db.ref("students/" + studentID).get().then(snapshot => {
        if (!snapshot.exists()) { alert("Student not found!"); return; }
        const data = snapshot.val();
        if (data.password === studentPass) {
            localStorage.setItem("userID", studentID);
            window.location.href = "student-dashboard.html";
        } else { alert("Incorrect Password!"); }
    });

    return false;
}

// -------------------- PARENT LOGIN --------------------
function parentLogin() {
    const parentID = document.getElementById("parentID").value;
    const parentPass = document.getElementById("parentPass").value;

    db.ref("parents/" + parentID).get().then(snapshot => {
        if (!snapshot.exists()) { alert("Parent not found!"); return; }
        const data = snapshot.val();
        if (data.password === parentPass) {
            localStorage.setItem("userID", parentID);
            window.location.href = "parent-dashboard.html";
        } else { alert("Incorrect Password!"); }
    });

    return false;
}
