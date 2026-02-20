let evetBtn = document.getElementById("evet");
let hayirBtn = document.getElementById("hayir");

let scale = 1;

hayirBtn.addEventListener("click", function(){
scale += 0.3;
evetBtn.style.transform = "scale(" + scale + ")";

let randomX = Math.random() * 200;
let randomY = Math.random() * 120;

hayirBtn.style.left = randomX + "px";
hayirBtn.style.top = randomY + "px";
});

evetBtn.addEventListener("click", function(){
window.location.href = "sevdigim.html";
});