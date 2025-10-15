const passwordInput = document.getElementById('password-input');
const submitBtn = document.getElementById('submit-btn');
const errorMsg = document.getElementById('error-msg');
const wishContainer = document.getElementById('wish-container');
const gameContainer = document.querySelector('.game-container');
const sparklesContainer = document.getElementById('sparkles');

// Password set to "Komal"
const password = 'Komal';

submitBtn.addEventListener('click', checkPassword);

passwordInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') checkPassword();
});

function checkPassword() {
    const userInput = passwordInput.value.trim();
    if (userInput === password) {
        gameContainer.classList.add('hidden');
        wishContainer.classList.remove('hidden');
        createSparkles(35);
    } else {
        errorMsg.textContent = "Wrong password! Please try again.";
        passwordInput.value = '';
        passwordInput.focus();
        setTimeout(() => { errorMsg.textContent = ''; }, 2500);
    }
}

function createSparkles(number) {
    sparklesContainer.innerHTML = '';
    for (let i = 0; i < number; i++) {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        sparkle.style.top = Math.random() * 80 + 'px';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.animationDelay = (Math.random() * 1.3) + 's';
        sparklesContainer.appendChild(sparkle);
    }
}
