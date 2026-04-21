const btnEl = document.querySelector(".btn");
const inputEl = document.getElementById("input");
const copyBtn = document.getElementById("copy-btn");
const alertEl = document.getElementById("alert");

// Generate Password on click
btnEl.addEventListener('click', () => {
    generatePassword();
});

// Copy Password on click
copyBtn.addEventListener('click', () => {
    if (inputEl.value) {
        inputEl.select();
        inputEl.setSelectionRange(0, 99999); // For mobile
        navigator.clipboard.writeText(inputEl.value);
        
        showNotification();
    }
});

function generatePassword() {
    const chars = "0123456789abcdefghijklmnopqrstuvwABCDEFGHIJKLMNOPQRSTUVWXYZ[]{}*-+/\><!@#$%^&*()_";
    const passwordLength = 14;
    let password = "";

    for (let index = 0; index < passwordLength; index++) {
        let randomNum = Math.floor(Math.random() * chars.length);
        password += chars[randomNum];
    }
    inputEl.value = password;
}

function showNotification() {
    alertEl.style.display = "block";
    setTimeout(() => {
        alertEl.style.display = "none";
    }, 2000);
}