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
    sessionStorage.setItem('unlocked', '1');
    const hasFormData = !!localStorage.getItem('formData');
    const target = hasFormData ? 'home.html' : 'index.html';
    const qs = params.toString();
    location.href = target + (qs ? '?' + qs : '');
}

function bufToB64(buf) {
    return btoa(String.fromCharCode(...new Uint8Array(buf)));
}

function b64ToBuf(b64) {
    const bin = atob(b64);
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return arr.buffer;
}

function showAnimatedFaceId() {
    faceIdOverlay.classList.add("active");
    faceIdRing.classList.remove("verified");
    faceIdStatus.textContent = "Face ID";
    setTimeout(() => {
        faceIdRing.classList.add("verified");
        setTimeout(() => {
            toHome();
        }, 550);
    }, 850);
}

async function tryRealFaceId() {
    if (!window.PublicKeyCredential || !navigator.credentials) {
        showAnimatedFaceId();
        return;
    }
    try {
        const available = await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
        if (!available) {
            showAnimatedFaceId();
            return;
        }
        const savedCredId = localStorage.getItem('webauthnCredId');
        const challenge = new Uint8Array(32);
        crypto.getRandomValues(challenge);

        if (savedCredId) {
            await navigator.credentials.get({
                publicKey: {
                    challenge,
                    rpId: window.location.hostname,
                    allowCredentials: [{
                        id: b64ToBuf(savedCredId),
                        type: "public-key",
                        transports: ["internal"]
                    }],
                    userVerification: "required",
                    timeout: 60000
                }
            });
            toHome();
        } else {
            const userId = new Uint8Array(16);
            crypto.getRandomValues(userId);
            const cred = await navigator.credentials.create({
                publicKey: {
                    challenge,
                    rp: {
                        name: "mObywatel",
                        id: window.location.hostname
                    },
                    user: {
                        id: userId,
                        name: "mobywatel-user",
                        displayName: "mObywatel"
                    },
                    pubKeyCredParams: [
                        { type: "public-key", alg: -7 },
                        { type: "public-key", alg: -257 }
                    ],
                    authenticatorSelection: {
                        authenticatorAttachment: "platform",
                        userVerification: "required",
                        residentKey: "preferred"
                    },
                    timeout: 60000
                }
            });
            if (cred && cred.rawId) {
                localStorage.setItem('webauthnCredId', bufToB64(cred.rawId));
            }
            toHome();
        }
    } catch (err) {
        if (err && (err.name === "NotAllowedError" || err.name === "AbortError")) {
            loginError.textContent = "Anulowano Face ID";
            loginError.classList.add("visible");
        } else {
            showAnimatedFaceId();
        }
    }
}

loginBtn.addEventListener('click', () => {
    const entered = input.value.trim();
    if (!entered) {
        loginError.textContent = "Wpisz hasło lub użyj Face ID";
        loginError.classList.add("visible");
        passwordBox.classList.remove("shake");
        void passwordBox.offsetWidth;
        passwordBox.classList.add("shake");
        return;
    }
    const savedPass = localStorage.getItem('appPassword');
    if (savedPass && entered !== savedPass) {
        loginError.textContent = "Nieprawidłowe hasło";
        loginError.classList.add("visible");
        passwordBox.classList.remove("shake");
        void passwordBox.offsetWidth;
        passwordBox.classList.add("shake");
        return;
    }
    if (!savedPass) {
        try { localStorage.setItem('appPassword', entered); } catch (e) {}
    }
    toHome();
});

faceIdBtn.addEventListener('click', () => {
    loginError.classList.remove("visible");
    tryRealFaceId();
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