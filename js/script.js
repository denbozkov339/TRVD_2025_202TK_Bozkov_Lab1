// Файли
const fileForm = document.getElementById('fileForm');
const fileList = document.getElementById('fileList');

if(fileForm) {
    fileForm.addEventListener('submit', e => {
        e.preventDefault();
        const fileName = document.getElementById('fileName').value;
        const li = document.createElement('li');
        li.textContent = fileName;
        li.addEventListener('click', () => li.remove());
        fileList.appendChild(li);
        fileForm.reset();
    });
}

// Користувачі
const userForm = document.getElementById('userForm');
const userList = document.getElementById('userList');

if(userForm) {
    userForm.addEventListener('submit', e => {
        e.preventDefault();
        const userName = document.getElementById('userName').value;
        const li = document.createElement('li');
        li.textContent = userName;
        li.addEventListener('click', () => li.remove());
        userList.appendChild(li);
        userForm.reset();
    });
}