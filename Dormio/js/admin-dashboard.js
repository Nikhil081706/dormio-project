document.addEventListener('DOMContentLoaded', () => {

    // ===== Firebase Refs =====
    const dbStudents = db.ref('students'); // Realtime Database 'students' node
    const dbParents = db.ref('parents');   // Realtime Database 'parents' node

    // ===== Sidebar Navigation =====
    const sidebarItems = document.querySelectorAll('.sidebar ul li[data-section]');
    const sections = document.querySelectorAll('.section');

    sidebarItems.forEach(item => {
        item.addEventListener('click', () => {
            const target = item.getAttribute('data-section');
            sidebarItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            sections.forEach(sec => sec.classList.add('hidden-section'));
            const sectionToShow = document.getElementById(target);
            if (sectionToShow) sectionToShow.classList.remove('hidden-section');
        });
    });

    // ===== Logout =====
    const logoutBtn = document.getElementById('logout-btn');
    logoutBtn.addEventListener('click', () => {
        localStorage.clear();
        window.location.href = 'index.html';
    });

    // ===== Admin Name =====
    const adminName = localStorage.getItem('adminName') || 'Admin';
    document.getElementById('admin-name').innerText = adminName;

    // ===== Notifications =====
    const notificationCount = 3; // Example, can calculate dynamically later
    document.getElementById('notification-count').innerText = notificationCount;

    // ===== Load Dashboard Stats =====
    dbStudents.get().then(snapshot => {
        const students = snapshot.exists() ? snapshot.val() : {};
        document.getElementById('total-students').innerText = Object.keys(students).length;

        // Fill students table
        const tbody = document.getElementById('students-table').querySelector('tbody');
        tbody.innerHTML = '';
        Object.values(students).forEach(s => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${s.id}</td>
                <td>${s.name}</td>
                <td>₹${s.feesPaid || 0}</td>
                <td>
                    <button onclick="editStudent('${s.id}')">Edit</button>
                    <button onclick="deleteStudent('${s.id}')">Delete</button>
                </td>`;
            tbody.appendChild(tr);
        });

        // Total Fees
        let totalFees = Object.values(students).reduce((sum, s) => sum + (s.feesPaid || 0), 0);
        document.getElementById('total-fees').innerText = '₹' + totalFees;
    });

    dbParents.get().then(snapshot => {
        const parents = snapshot.exists() ? snapshot.val() : {};
        document.getElementById('total-parents').innerText = Object.keys(parents).length;

        // Fill parents table
        const tbody = document.getElementById('parents-table').querySelector('tbody');
        tbody.innerHTML = '';
        Object.values(parents).forEach(p => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${p.id}</td>
                <td>${p.name}</td>
                <td>${p.childName || ''}</td>
                <td>
                    <button onclick="editParent('${p.id}')">Edit</button>
                    <button onclick="deleteParent('${p.id}')">Delete</button>
                </td>`;
            tbody.appendChild(tr);
        });
    });

});

// ===== Example Functions for Add/Edit/Delete =====
function openAddStudent() { alert('Open Add Student Modal'); }
function openAddParent() { alert('Open Add Parent Modal'); }
function editStudent(id) { alert('Edit Student: ' + id); }
function deleteStudent(id) { alert('Delete Student: ' + id); }
function editParent(id) { alert('Edit Parent: ' + id); }
function deleteParent(id) { alert('Delete Parent: ' + id); }
