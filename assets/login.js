var params = new URLSearchParams(window.location.search);

const loginBtn = document.getElementById("loginBtn");
const loginError = document.getElementById("loginError");
const passwordBox = document.querySelector(".password_box");
const faceIdBtn = document.getElementById("faceIdBtn");
const faceIdOverlay = document.getElementById("faceIdOverlay");
const faceIdStatus = document.getElementById("faceIdStatus");
const faceIdRing = document.getElementById("faceIdRing");
const input = document.querySelector(".password_input");
const eye = document.querySelector(".eye");

var welcome = "Dzień dobry!";
var date = new Date();
if (date.getHours() >= 18) {
    welcome = "Dobry wieczór!";
}
document.querySelector(".welcome").innerHTML = welcome;

function toHome() {
    const hasFormData = !!localStorage.getItem('formData');
    const target = hasFormData ? 'home.html' : 'index.html';
    const qs = params.toString();
    location.href = target + (qs ? '?' + qs : '');
}

loginBtn.addEventListener('click', () => {
    if (!input.value.trim()) {
        loginError.classList.add("visible");
        passwordBox.classList.remove("shake");
        void passwordBox.offsetWidth;
        passwordBox.classList.add("shake");
        return;
    }
    toHome();
});

faceIdBtn.addEventListener('click', () => {
    faceIdOverlay.classList.add("active");
    faceIdRing.classList.remove("verified");
    faceIdStatus.textContent = "Face ID";
    setTimeout(() => {
        faceIdRing.classList.add("verified");
        setTimeout(() => {
            toHome();
        }, 550);
    }, 850);
});

input.addEventListener("keypress", (event) => {
    if (event.key === 'Enter') {
        document.activeElement.blur();
        loginBtn.click();
    }
});

input.addEventListener("focus", () => {
    loginError.classList.remove("visible");
});

eye.addEventListener('click', () => {
    if (eye.classList.contains("eye_close")) {
        eye.classList.remove("eye_close");
        input.type = "password";
    } else {
        eye.classList.add("eye_close");
        input.type = "text";
    }
});