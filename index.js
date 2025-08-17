document.addEventListener('DOMContentLoaded', function() {
    const userForm = document.getElementById('userForm');
    const userName = document.getElementById('userName');
    const userAge = document.getElementById('userAge');
    const userEmail = document.getElementById('userEmail');
    const usersTableBody = document.getElementById('usersTableBody');
    const userStats = document.getElementById('userStats');
    
    let users = [
        { id: 1, name: 'أحمد محمد', age: 28, email: 'ahmed@example.com' },
        { id: 2, name: 'فاطمة علي', age: 25, email: 'fatma@example.com' },
        { id: 3, name: 'محمود حسن', age: 32, email: 'mahmoud@example.com' }
    ];
    let editingUserId = null;
    
    function createUserRow(user) {
        const row = document.createElement('tr');
        row.className = 'user-row';
        row.dataset.userId = user.id;
        
        row.innerHTML = `
            <td class="user-name">${user.name}</td>
            <td class="user-age">${user.age} سنة</td>
            <td class="user-email">${user.email}</td>
            <td class="user-actions">
                <button class="edit-btn" onclick="editUser(${user.id})">تعديل</button>
                <button class="delete-btn" onclick="deleteUser(${user.id})">حذف</button>
            </td>
        `;
        
        return row;
    }
    
    function displayUsers() {
        usersTableBody.innerHTML = '';
        
        if (users.length === 0) {
            const emptyRow = document.createElement('tr');
            emptyRow.innerHTML = '<td colspan="4" class="empty-state">مفيش مستخدمين مضافين دلوقتي</td>';
            usersTableBody.appendChild(emptyRow);
            return;
        }
        
        users.forEach(user => {
            const userRow = createUserRow(user);
            usersTableBody.appendChild(userRow);
        });
    }
    
    function updateStats() {
        const totalUsers = users.length;
        const averageAge = totalUsers > 0 ? 
            Math.round(users.reduce((sum, user) => sum + user.age, 0) / totalUsers) : 0;
        const youngestAge = totalUsers > 0 ? Math.min(...users.map(user => user.age)) : 0;
        const oldestAge = totalUsers > 0 ? Math.max(...users.map(user => user.age)) : 0;
        
        userStats.innerHTML = `
            <div class="stat-item">
                <span class="stat-number">${totalUsers}</span>
                <span class="stat-label">عدد المستخدمين</span>
            </div>
            <div class="stat-item">
                <span class="stat-number">${averageAge}</span>
                <span class="stat-label">متوسط العمر</span>
            </div>
            <div class="stat-item">
                <span class="stat-number">${youngestAge}</span>
                <span class="stat-label">أصغر عمر</span>
            </div>
            <div class="stat-item">
                <span class="stat-number">${oldestAge}</span>
                <span class="stat-label">أكبر عمر</span>
            </div>
        `;
    }
    
    function addUser(event) {
        event.preventDefault();
        
        const name = userName.value.trim();
        const age = parseInt(userAge.value);
        const email = userEmail.value.trim();
        
        if (name === '') {
            alert('لازم تكتب اسم المستخدم');
            return;
        }
        
        if (isNaN(age) || age < 1 || age > 120) {
            alert('لازم تكتب عمر صحيح من 1 لـ 120 سنة');
            return;
        }
        
        if (email === '' || !email.includes('@')) {
            alert('لازم تكتب بريد إلكتروني صحيح');
            return;
        }
        
        const emailExists = users.some(user => user.email === email);
        if (emailExists) {
            alert('البريد الإلكتروني ده موجود فعلاً');
            return;
        }
        
        const newUser = {
            id: Date.now(),
            name: name,
            age: age,
            email: email
        };
        
        users.push(newUser);
        displayUsers();
        updateStats();
        
        userName.value = '';
        userAge.value = '';
        userEmail.value = '';
        
        alert(`تم إضافة المستخدم "${name}" بنجاح`);
    }
    
    window.editUser = function(userId) {
        if (editingUserId !== null) {
            alert('خلص تعديل المستخدم الحالي الأول');
            return;
        }
        
        const user = users.find(u => u.id === userId);
        if (!user) return;
        
        editingUserId = userId;
        const row = document.querySelector(`tr[data-user-id="${userId}"]`);
        
        row.innerHTML = `
            <td><input type="text" class="edit-input" id="editName" value="${user.name}"></td>
            <td><input type="number" class="edit-input" id="editAge" value="${user.age}" min="1" max="120"></td>
            <td><input type="email" class="edit-input" id="editEmail" value="${user.email}"></td>
            <td class="user-actions">
                <button class="save-btn" onclick="saveUser(${userId})">حفظ</button>
                <button class="cancel-btn" onclick="cancelEdit(${userId})">إلغاء</button>
            </td>
        `;
    };
    
    window.saveUser = function(userId) {
        const editName = document.getElementById('editName').value.trim();
        const editAge = parseInt(document.getElementById('editAge').value);
        const editEmail = document.getElementById('editEmail').value.trim();
        
        if (editName === '') {
            alert('لازم تكتب اسم المستخدم');
            return;
        }
        
        if (isNaN(editAge) || editAge < 1 || editAge > 120) {
            alert('لازم تكتب عمر صحيح من 1 لـ 120 سنة');
            return;
        }
        
        if (editEmail === '' || !editEmail.includes('@')) {
            alert('لازم تكتب بريد إلكتروني صحيح');
            return;
        }
        
        const emailExists = users.some(user => user.email === editEmail && user.id !== userId);
        if (emailExists) {
            alert('البريد الإلكتروني ده موجود فعلاً');
            return;
        }
        
        const userIndex = users.findIndex(u => u.id === userId);
        if (userIndex !== -1) {
            users[userIndex].name = editName;
            users[userIndex].age = editAge;
            users[userIndex].email = editEmail;
            
            editingUserId = null;
            displayUsers();
            updateStats();
            alert('تم تعديل بيانات المستخدم بنجاح');
        }
    };
    
    window.cancelEdit = function(userId) {
        editingUserId = null;
        displayUsers();
    };
    
    window.deleteUser = function(userId) {
        const user = users.find(u => u.id === userId);
        if (!user) return;
        
        if (confirm(`متأكد إنك عايز تحذف المستخدم "${user.name}"؟`)) {
            users = users.filter(u => u.id !== userId);
            editingUserId = null;
            displayUsers();
            updateStats();
            alert(`تم حذف المستخدم "${user.name}" بنجاح`);
        }
    };
    
    userForm.addEventListener('submit', addUser);
    
    userName.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            userAge.focus();
        }
    });
    
    userAge.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            userEmail.focus();
        }
    });
    
    displayUsers();
    updateStats();
});