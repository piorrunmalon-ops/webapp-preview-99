if (localStorage.getItem('formData') && sessionStorage.getItem('unlocked') !== '1' && !new URLSearchParams(window.location.search).has('edit')) {
    window.location.replace('login.html');
}

let upload;
let imageInput;
let idOwnImage;

document.addEventListener('DOMContentLoaded', () => {
    upload = document.querySelector('.upload');
    idOwnImage = document.querySelector('.id_own_image');
    imageInput = document.createElement('input');
    
    imageInput.type = 'file';
    imageInput.accept = 'image/*';
    imageInput.style.display = 'none';
    document.body.appendChild(imageInput);

    upload.addEventListener('click', () => {
        imageInput.value = '';
        imageInput.click();
        upload.classList.remove('error_shown');
    });

    function saveUploadedImage(dataUrl) {
        try {
            localStorage.setItem('uploadedImage', dataUrl);
            return dataUrl;
        } catch (err) {
            return null;
        }
    }

    function compressImage(dataUrl, callback, maxDim = 1024, quality = 0.85) {
        const img = new Image();
        img.onload = () => {
            let { width, height } = img;
            if (width > maxDim || height > maxDim) {
                const scale = Math.min(maxDim / width, maxDim / height);
                width = Math.round(width * scale);
                height = Math.round(height * scale);
            }
            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);
            callback(canvas.toDataURL('image/jpeg', quality));
        };
        img.onerror = () => callback(dataUrl);
        img.src = dataUrl;
    }

    imageInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (!file) return;

        upload.classList.add('upload_loading');

        const reader = new FileReader();
        reader.onload = function(e) {
            const result = e.target.result;
            const finishUpload = (finalUrl) => {
                upload.querySelector('.upload_uploaded').src = finalUrl;
                upload.classList.remove('upload_loading');
                upload.classList.add('upload_loaded');
                compressImage(finalUrl, (compactUrl) => {
                    try {
                        localStorage.setItem('uploadedImageCompact', compactUrl);
                    } catch (err) {}
                }, 180, 0.58);
            };

            if (saveUploadedImage(result)) {
                finishUpload(result);
            } else {
                compressImage(result, (compressedUrl) => {
                    saveUploadedImage(compressedUrl);
                    finishUpload(compressedUrl);
                }, 1024, 0.85);
            }
        };
        reader.onerror = () => {
            upload.classList.remove('upload_loading');
            upload.classList.add('error_shown');
        };
        reader.readAsDataURL(file);
    });
});

var selector = document.querySelector(".selector_box");
selector.addEventListener('click', () => {
    selector.classList.toggle("selector_open");
});

document.querySelectorAll(".date_input").forEach((element) => {
    element.addEventListener('click', () => {
        document.querySelector(".date").classList.remove("error_shown");
    });
});

var sex = "m";
document.querySelectorAll(".selector_option").forEach((option) => {
    option.addEventListener('click', () => {
        sex = option.id;
        document.querySelector(".selected_text").innerHTML = option.innerHTML;
    });
});

document.querySelectorAll(".input_holder").forEach((element) => {
    const input = element.querySelector(".input");
    input.addEventListener('click', () => {
        element.classList.remove("error_shown");
    });
});

document.querySelector(".go").addEventListener('click', processForm);

function processForm() {
    var empty = [];
    var params = new URLSearchParams();

    var birthday = "";
    var dateEmpty = false;
    document.querySelectorAll(".date_input").forEach((element) => {
        birthday = birthday + "." + element.value;
        if (isEmpty(element.value)) {
            dateEmpty = true;
        }
    });

    birthday = birthday.substring(1);

    if (dateEmpty) {
        var dateElement = document.querySelector(".date");
        dateElement.classList.add("error_shown");
        empty.push(dateElement);
    } else {
        params.set("birthday", birthday);
        params.set("sex", sex);
    }

    document.querySelectorAll(".input_holder").forEach((element) => {
        var input = element.querySelector(".input");
        if (isEmpty(input.value)) {
            empty.push(element);
            element.classList.add("error_shown");
        } else {
            params.set(input.id, input.value);
            localStorage.setItem(`input_${input.id}`, input.value);
        }
    });

    if (empty.length === 0) {
        forwardToId(params);
    } else {
        empty[0].scrollIntoView({ behavior: 'smooth' });
    }
}

function forwardToId(params) {
    sessionStorage.setItem('unlocked', '1');
    try {
        const formData = Object.fromEntries(params.entries());
        localStorage.setItem('formData', JSON.stringify(formData));
    } catch (e) {
        // Ignore storage quota errors so navigation still proceeds
    }
    window.location.href = 'card.html?' + params.toString();
}

function isEmpty(value) {
    return /^\s*$/.test(value);
}

var guide = document.querySelector(".guide_holder");
guide.addEventListener('click', () => {
    guide.classList.toggle("unfolded");
});
