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

// Parent name
const parentName = localStorage.getItem('parentName') || 'Parent';
document.getElementById('parent-name').innerText = parentName;

// Notifications
document.getElementById('notification-count').innerText = "1";

// Example stats
document.getElementById('total-children').innerText = 2;
document.getElementById('pending-fees').innerText = "₹12000";
