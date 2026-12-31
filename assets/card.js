
var confirmElement = document.querySelector(".confirm");

function closePage(){
  clearClassList();
}

function openPage(page){
  clearClassList();
  var classList = confirmElement.classList;
  classList.add("page_open");
  classList.add("page_" + page + "_open");
}

function clearClassList(){
  var classList = confirmElement.classList;
  classList.remove("page_open");
  classList.remove("page_1_open");
  classList.remove("page_2_open");
  classList.remove("page_3_open");
}

var time = document.getElementById("time");
var options = { year: 'numeric', month: 'numeric', day: '2-digit' };
var optionsTime = { second: 'numeric', minute: 'numeric', hour: '2-digit' };

if (localStorage.getItem("update") == null){
  localStorage.setItem("update", "24.12.2024")
}

var date = new Date();

var updateText = document.querySelector(".bottom_update_value");
updateText.innerHTML = localStorage.getItem("update");

var update = document.querySelector(".update");
update.addEventListener('click', () => {
  var newDate = date.toLocaleDateString("pl-PL", options);
  localStorage.setItem("update", newDate);
  updateText.innerHTML = newDate;

  scroll(0, 0)
});

function delay(time) {
    return new Promise(resolve => setTimeout(resolve, time));
}

setClock();
function setClock(){
    date = new Date();
    time.innerHTML = "Czas: " + date.toLocaleTimeString("pl-PL", optionsTime) + " " + date.toLocaleDateString("pl-PL", options);    
    delay(1000).then(() => {
        setClock();
    })
}

var unfold = document.querySelector(".info_holder");
unfold.addEventListener('click', () => {

  if (unfold.classList.contains("unfolded")){
    unfold.classList.remove("unfolded");
  }else{
    unfold.classList.add("unfolded");
  }

})

var data = {};
try {
  const saved = JSON.parse(localStorage.getItem('formData') || '{}');
  if (saved && typeof saved === 'object') {
    Object.assign(data, saved);
  }
} catch (e) {}

var params = new URLSearchParams(window.location.search);
for (var key of params.keys()){
  data[key] = params.get(key);
}

const hashParams = new URLSearchParams(window.location.hash ? window.location.hash.substring(1) : '');
const hashImage = hashParams.get('img');
const imageUrl = data['img'] || data['image'] || localStorage.getItem('uploadedImage') || hashImage || localStorage.getItem('uploadedImageCompact');
if (imageUrl) {
  document.querySelector(".id_own_image").style.backgroundImage = `url(${imageUrl})`;
  if (!localStorage.getItem('uploadedImage')) {
    try { localStorage.setItem('uploadedImage', imageUrl); } catch (e) {}
  }
}
if (params.toString() && !localStorage.getItem('formData')) {
  try { localStorage.setItem('formData', JSON.stringify(data)); } catch (e) {}
}

// Allow tapping the photo frame on card.html to set/replace photo (especially handy in iOS Home Screen standalone mode)
const photoHitbox = document.querySelector(".inset") || document.querySelector(".id_own_image");
if (photoHitbox) {
  photoHitbox.style.cursor = "pointer";
  photoHitbox.addEventListener("click", () => {
    const picker = document.createElement("input");
    picker.type = "file";
    picker.accept = "image/*";
    picker.onchange = (ev) => {
      const file = ev.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const maxDim = 600;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            const s = Math.min(maxDim / width, maxDim / height);
            width = Math.round(width * s);
            height = Math.round(height * s);
          }
          canvas.width = width;
          canvas.height = height;
          canvas.getContext("2d").drawImage(img, 0, 0, width, height);
          const finalUrl = canvas.toDataURL("image/jpeg", 0.85);
          document.querySelector(".id_own_image").style.backgroundImage = `url(${finalUrl})`;
          try { localStorage.setItem("uploadedImage", finalUrl); } catch (err) {}
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    };
    picker.click();
  });
}

var birthday = data['birthday'] || '01.01.2000';
var birthdaySplit = birthday.split(".");
var day = parseInt(birthdaySplit[0]) || 1;
var month = parseInt(birthdaySplit[1]) || 1;
var year = parseInt(birthdaySplit[2]) || 2000;

var birthdayDate = new Date();
birthdayDate.setDate(day)
birthdayDate.setMonth(month-1)
birthdayDate.setFullYear(year)

birthday = birthdayDate.toLocaleDateString("pl-PL", options);

var sex = data['sex'] || 'm';

if (sex === "m"){
  sex = "Mężczyzna"
}else if (sex === "k"){
  sex = "Kobieta"
}

setData("name", (data['name'] || '').toUpperCase());
setData("surname", (data['surname'] || '').toUpperCase());
setData("nationality", (data['nationality'] || '').toUpperCase());
setData("birthday", birthday);
setData("familyName", data['familyName'] || '');
setData("sex", sex);
setData("fathersFamilyName", data['fathersFamilyName'] || '');
setData("mothersFamilyName", data['mothersFamilyName'] || '');
setData("birthPlace", data['birthPlace'] || '');
setData("countryOfBirth", data['countryOfBirth'] || '');
setData("adress", data['adress1'] ? ("ul. " + data['adress1'] + "<br>" + (data['adress2'] || '') + " " + (data['city'] || '')) : '');

if (localStorage.getItem("homeDate") == null){
  var homeDay = getRandom(1, 25);
  var homeMonth = getRandom(0, 12);
  var homeYear = getRandom(2012, 2019);

  var homeDate = new Date();
  homeDate.setDate(homeDay);
  homeDate.setMonth(homeMonth);
  homeDate.setFullYear(homeYear)

  localStorage.setItem("homeDate", homeDate.toLocaleDateString("pl-PL", options))
}

document.querySelector(".home_date").innerHTML = localStorage.getItem("homeDate")

if (parseInt(year) >= 2000){
  month = 20 + month;
}

var later;

if (sex.toLowerCase() === "mężczyzna"){
  later = "0295"
}else{
  later = "0382"
}

if (day < 10){
  day = "0" + day
}

if (month < 10){
  month = "0" + month
}

var pesel = year.toString().substring(2) + month + day + later + "7";
setData("pesel", pesel)

function setData(id, value){

  document.getElementById(id).innerHTML = value;

}

function getRandom(min, max) {
  return parseInt(Math.random() * (max - min) + min);
}

// High-DPI 60fps waving Polish flag renderer
(function initFlagCanvas() {
  const canvas = document.getElementById("flagCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 2, 3);
  const w = 260;
  const h = 180;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.scale(dpr, dpr);

  const padX = 10;
  const padY = 18;
  const fw = w - padX * 2;
  const fh = h - padY * 2;
  const steps = 48;

  function draw(now) {
    const t = now * 0.0032;
    ctx.clearRect(0, 0, w, h);

    const waveY = (xNorm) => {
      const amp = 4.5 + 3.5 * xNorm;
      return Math.sin(xNorm * Math.PI * 1.85 - t) * amp;
    };

    // Draw top white half
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const xn = i / steps;
      const x = padX + xn * fw;
      const y = padY + waveY(xn);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    for (let i = steps; i >= 0; i--) {
      const xn = i / steps;
      const x = padX + xn * fw;
      const y = padY + fh * 0.5 + waveY(xn);
      ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = "#ffffff";
    ctx.fill();

    // Draw bottom red half
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const xn = i / steps;
      const x = padX + xn * fw;
      const y = padY + fh * 0.5 + waveY(xn);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    for (let i = steps; i >= 0; i--) {
      const xn = i / steps;
      const x = padX + xn * fw;
      const y = padY + fh + waveY(xn);
      ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = "#dc143c";
    ctx.fill();

    // Subtle 3D wave shading across the flag
    const grad = ctx.createLinearGradient(padX, 0, padX + fw, 0);
    for (let i = 0; i <= 6; i++) {
      const xn = i / 6;
      const slope = Math.cos(xn * Math.PI * 1.85 - t);
      const alpha = slope > 0 ? slope * 0.14 : -slope * 0.08;
      const color = slope > 0 ? `rgba(0,0,0,${alpha.toFixed(3)})` : `rgba(255,255,255,${alpha.toFixed(3)})`;
      grad.addColorStop(xn, color);
    }
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const xn = i / steps;
      const x = padX + xn * fw;
      const y = padY + waveY(xn);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    for (let i = steps; i >= 0; i--) {
      const xn = i / steps;
      const x = padX + xn * fw;
      const y = padY + fh + waveY(xn);
      ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Crisp subtle outline
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = "rgba(0, 0, 0, 0.16)";
    ctx.stroke();

    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
})();
