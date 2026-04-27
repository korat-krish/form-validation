const form = document.getElementById('form');
const email = document.getElementById('email');
const password = document.getElementById('password');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');

function showError(input, msg) {
    input.className = 'error';
    const small = input.nextElementSibling;
    small.textContent = msg;
}

function showSuccess(input) {
    input.className = 'success';
    const small = input.nextElementSibling;
    small.textContent = '';
}

function checkEmail() {
    const val = email.value.trim();
    if (!val) {
        showError(email, 'Email is required');
        return false;
    }
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(val)) {
        showError(email, 'Enter a valid email');
        return false;
    }
    showSuccess(email);
    return true;
}

function checkPassword() {
    const val = password.value.trim();
    if (!val) {
        showError(password, 'Password is required');
        return false;
    }
    if (val.length < 6) {
        showError(password, 'Min 6 characters');
        return false;
    }
    showSuccess(password);
    return true;
}

email.addEventListener('input', checkEmail);
email.addEventListener('blur', checkEmail);
password.addEventListener('input', checkPassword);
password.addEventListener('blur', checkPassword);

form.addEventListener('submit', function(e) {
    e.preventDefault();
    const validEmail = checkEmail();
    const validPass = checkPassword();
    if (validEmail && validPass) {
        alert('Form submitted successfully!');
        form.reset();
        email.className = '';
        password.className = '';
    }
});

