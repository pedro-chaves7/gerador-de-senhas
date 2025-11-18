const passwordCR = document.getElementById('password');
const copyBtn = document.getElementById('copy-button');
const lengthCR = document.getElementById('length');
const lengthValue = document.getElementById('length-value');

const lowercaseCR = document.getElementById('include-lowercase');
const uppercaseCR = document.getElementById('include-uppercase');
const numbersCR = document.getElementById('include-numbers');
const symbolsCR = document.getElementById('include-symbols');

const generate = document.getElementById('generate-button');
const themeToggle = document.getElementById('theme-toggle');

// Character sets
const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+~`|}{[]:;?><,./-=";

// Update length value display
lengthCR.addEventListener('input', () => {
    lengthValue.textContent = lengthCR.value;
});

// Generate password
function generatePassword() {
    let chars = '';

    if (lowercaseCR.checked) chars += lowercaseChars;
    if (uppercaseCR.checked) chars += uppercaseChars;
    if (numbersCR.checked) chars += numberChars;
    if (symbolsCR.checked) chars += symbolChars;

    // evita erro se nada for selecionado
    if (chars.length === 0) {
        passwordCR.value = "Selecione pelo menos 1 opção";
        return;
    }

    let password = "";
    const length = parseInt(lengthCR.value);

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
    }

    passwordCR.value = password;
}

generate.addEventListener('click', generatePassword);

// Copy password to clipboard
copyBtn.addEventListener('click', () => {
    passwordCR.select();
    document.execCommand('copy');
});
