// Sidebar navigation
document.querySelectorAll('.sidebar ul li[data-section]').forEach(li => {
    li.addEventListener('click', () => {
        const sectionId = li.getAttribute('data-section');
        document.querySelectorAll('.section').forEach(sec => sec.classList.add('hidden-section'));
        document.querySelectorAll('.sidebar ul li').forEach(item => item.classList.remove('active'));
        document.getElementById(sectionId).classList.remove('hidden-section');
        li.classList.add('active');
    });
});

// Logout
document.getElementById('logout-btn').addEventListener('click', () => {
    localStorage.clear();
    window.location.href = 'index.html';
});

// Student name
const studentName = localStorage.getItem('studentName') || 'Student';
document.getElementById('student-name').innerText = studentName;

// Notifications example
document.getElementById('notification-count').innerText = "2";

// Example stats
document.getElementById('pending-fees').innerText = "₹5000";
document.getElementById('attendance').innerText = "92%";
document.getElementById('assignments').innerText = "3";
