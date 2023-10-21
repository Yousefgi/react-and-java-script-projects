document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();
    // Static email and password for validation
    const staticEmail = 'your@email.com';
    const staticPassword = 'yourpassword';

    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const emailAlertMessage = document.getElementById('emailAlertMessage');
    const passwordAlertMessage = document.getElementById('passwordAlertMessage');

    if(emailInput.value === ''){
        emailAlertMessage.textContent = 'Email is a required field. ';
    }else if(emailInput.value != staticEmail){
        emailAlertMessage.textContent = 'Invalid email. ';
    }

    if(passwordInput.value === ''){
        passwordAlertMessage.textContent = 'Password is a required field. ';
    }else if(passwordInput.value != staticPassword){
        passwordAlertMessage.textContent = 'Invalid password. ';
    }
    
    if (emailInput.value === staticEmail && passwordInput.value === staticPassword) {
        // Successful login
        emailAlertMessage.textContent = '';
        passwordAlertMessage.textContent = '';
        window.location.href = "poke_html.html";
    }
});
