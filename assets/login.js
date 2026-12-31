var params = new URLSearchParams(window.location.search);

const loginError = document.getElementById("loginError");
const passwordBox = document.querySelector(".password_box");
const faceIdBtn = document.getElementById("faceIdBtn");
const faceIdOverlay = document.getElementById("faceIdOverlay");
const faceIdStatus = document.getElementById("faceIdStatus");
const faceIdRing = document.querySelector(".faceid_ring");

document.querySelector(".login").addEventListener('click', () => {
    if (!original.trim() && !input.value.trim()) {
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
    faceIdStatus.textContent = "Skanowanie Face ID...";
    setTimeout(() => {
        faceIdRing.classList.add("verified");
        faceIdStatus.textContent = "Zweryfikowano ✓";
        setTimeout(() => {
            toHome();
        }, 450);
    }, 900);
});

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

var input = document.querySelector(".password_input");
input.addEventListener("keypress", (event) => {
    if (event.key === 'Enter') {
        document.activeElement.blur();
        document.querySelector(".login").click();
    }
});

input.addEventListener("focus", () => {
    loginError.classList.remove("visible");
});

var dot = "•";
var original = "";
var eye = document.querySelector(".eye");

input.addEventListener("input", () => {
    var value = input.value.toString();
    var char = value.substring(value.length - 1);
    if (value.length < original.length) {
        original = original.substring(0, original.length - 1);
    } else {
        original = original + char;
    }

    if (!eye.classList.contains("eye_close")) {
        var dots = "";
        for (var i = 0; i < value.length - 1; i++) {
            dots = dots + dot;
        }
        input.value = dots + char;
        setTimeout(() => {
            value = input.value;
            if (value.length != 0) {
                input.value = value.substring(0, value.length - 1) + dot;
            }
        }, 3000);
    }
});

eye.addEventListener('click', () => {
    var classlist = eye.classList;
    if (classlist.contains("eye_close")) {
        classlist.remove("eye_close");
        var dots = "";
        for (var i = 0; i < input.value.length - 1; i++) {
            dots = dots + dot;
        }
        input.value = dots;
    } else {
        classlist.add("eye_close");
        input.value = original;
    }
});