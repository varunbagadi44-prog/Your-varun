document.getElementById('loginform').addEventListener('submit', 
    function (e)
{
    e.preventDefault();

    
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    const usernameError = document.getElementById('usernameerror');
    const passwordError = document.getElementById('passworderror');

    usernameError.textContent ='';
    passwordError.textContent ='';

    let isValid = true;



if (username === '')
    {
        usernameError.textContent = 'username is required.';
        isValid = false;

    } else if (username.length < 3){
        usernameError.textContent='username must be at least 3 character.';
        isValid = false;

    } else if (username.length > 15){
        usernameError.textContent='username cannot be exceed 15 character.';
        isValid = false;

    }else if(!/^[a-zA-Z0-9]+$/.test(username)) {
        usernameError.textContent='username must be alphanumeric only.';
        isValid = false;
    }



if (password === '')
    {
        passwordError.textContent = 'password name is required.';
        isValid = false;

    } else if (password.length < 6){
        passwordError.textContent='password must be at least 6 character.';
        isValid = false;

    } else if(password.length > 20){
        passwordError.textContent='password cannot exceed 20 character.';
        isValid = false;

    }else if(!/[A-Z]/.test(password)) {
        passwordError.textContent='password must contain at least one uppercase.';
        isValid = false;

    }else if(!/[a-z]/.test(password)) {
        passwordError.textContent='password must contain at least one lowercase.';
        isValid = false;

    }else if(!/[0-9]/.test(password)) {
        passwordError.textContent='password must contain at least one digit.';
        isValid = false;

    }else if(/\s/.test(password)) {
        passwordError.textContent='password cannot contain space.';
        isValid = false;
    }


    if(isValid)
    {
        alert('Login Succesfull!');
    }

});