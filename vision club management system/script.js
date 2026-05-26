// LIVE DATE AND TIME CALENDAR
function updateCalendar(){
    const today = new Date();

    const options = {
        weekday:'long',
        year:'numeric',
        month:'long',
        day:'numeric',
        hour:'2-digit',
        minute:'2-digit',
        second:'2-digit'
    };

    const dateElement = document.getElementById('date');

    if(dateElement){
        dateElement.innerHTML = today.toLocaleDateString('en-US', options);
    }
}

setInterval(updateCalendar,1000);
updateCalendar();

// REGISTER USER USING LOCAL STORAGE
function registerUser(event){
    event.preventDefault();

    const fullname = document.getElementById('fullname').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const role = document.getElementById('role').value;
    const club = document.getElementById('club').value;

    const user = {
        fullname,
        email,
        password,
        role,
        club
    };

    localStorage.setItem(email, JSON.stringify(user));

    alert('Registration Successful!');

    window.location.href = 'login.html';
}

// LOGIN USER
function loginUser(event){
    event.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const userData = localStorage.getItem(email);

    if(userData === null){
        alert('User Not Found!');
        return;
    }

    const user = JSON.parse(userData);

    if(user.password === password){
        alert('Login Successful Welcome ' + user.fullname);
        window.location.href = 'index.html';
    }
    else{
        alert('Incorrect Password');
    }
}