const loader = document.getElementById("loader");
const music = document.getElementById("music");
const yes = document.getElementById("yes");
const no = document.getElementById("no");
const card = document.getElementById("card");
const secondPage = document.getElementById("secondPage");
const video = document.getElementById("video");

// Remove loader after animation
window.addEventListener("load", () => {
  setTimeout(()=> loader.style.display = "none", 2500);
});

// Play music on first click
document.body.addEventListener("click",()=>{ music.play(); }, {once:true});

// NO Button
let noClicks=0;
const noTexts = ["Are You Sure? 😢","Please Roozyy 😭","Think Again 😭","Don't Break My Heart 💔"];
no.addEventListener("mouseover",()=>{
  const x = (Math.random()-0.5)*150;
  const y = (Math.random()-0.5)*120;
  no.style.transform = `translate(${x}px,${y}px)`;
});
no.addEventListener("click",()=>{
  noClicks++;
  no.innerText = noTexts[noClicks % noTexts.length];
});

// YES Button
yes.addEventListener("click",()=>{
  music.pause();
  card.style.display="none";
  secondPage.classList.remove("hidden");
  video.play();
});

// Floating Hearts Background (First Page)
const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let hearts = [];
for(let i=0;i<40;i++){
  hearts.push({ x:Math.random()*canvas.width, y:Math.random()*canvas.height, size:Math.random()*12+6, speed:Math.random()*1+0.3 });
}
function drawHeart(x,y,s){
  ctx.fillStyle="rgba(255,105,180,0.5)";
  ctx.beginPath();
  ctx.moveTo(x,y);
  ctx.bezierCurveTo(x-s/2,y-s/2,x-s,y+s/3,x,y+s);
  ctx.bezierCurveTo(x+s,y+s/3,x+s/2,y-s/2,x,y);
  ctx.fill();
}
function animate(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  hearts.forEach(h=>{
    drawHeart(h.x,h.y,h.size);
    h.y -= h.speed;
    if(h.y < -20){ h.y = canvas.height; h.x = Math.random()*canvas.width; }
  });
  requestAnimationFrame(animate);
}
animate();

// Floating Hearts for Second Page Video
const heartsCanvas = document.getElementById("heartsVideoBg");
const heartsCtx = heartsCanvas.getContext("2d");
function resizeHeartsCanvas(){
  heartsCanvas.width = window.innerWidth;
  heartsCanvas.height = window.innerHeight;
}
resizeHeartsCanvas();
window.addEventListener("resize", resizeHeartsCanvas);

let heartsVideo = [];
for(let i=0;i<40;i++){
  heartsVideo.push({ x:Math.random()*heartsCanvas.width, y:Math.random()*heartsCanvas.height, size:Math.random()*12+6, speed:Math.random()*1+0.3 });
}

function drawHeartVideo(x,y,s){
  const colors=["rgba(255,105,180,0.5)","rgba(255,182,193,0.5)","rgba(255,20,147,0.5)"];
  heartsCtx.fillStyle = colors[Math.floor(Math.random()*colors.length)];
  heartsCtx.beginPath();
  heartsCtx.moveTo(x,y);
  heartsCtx.bezierCurveTo(x-s/2,y-s/2,x-s,y+s/3,x,y+s);
  heartsCtx.bezierCurveTo(x+s,y+s/3,x+s/2,y-s/2,x,y);
  heartsCtx.fill();
}

function animateHeartsVideo(){
  heartsCtx.clearRect(0,0,heartsCanvas.width,heartsCanvas.height);
  heartsVideo.forEach(h=>{
    drawHeartVideo(h.x,h.y,h.size);
    h.y -= h.speed;
    if(h.y < -20){ h.y = heartsCanvas.height; h.x = Math.random()*heartsCanvas.width; }
  });
  requestAnimationFrame(animateHeartsVideo);
}
animateHeartsVideo();
