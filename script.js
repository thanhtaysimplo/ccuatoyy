/* =============================
VARIABLES
============================= */

let showFinalCard = false;
let dontPressPressCount = 0;
let effectsStarted = false;

const isMobile = window.innerWidth < 768;

/* =============================
CARD DETAILS DATA
============================= */

const cardDetails = {
1:{
emoji:'💐',
title:'Chúc mừng 8/3',
text:'Nhân ngày 8/3, chúc Thong luôn xinh đẹp, rạng rõ và tràn đầy năng lượng tích cực. Mong rằng mỗi ngày trôi qua đều mang đến cho Thong thật nhiều niềm vui.'
},
2:{
emoji:'✨',
title:'Luôn Trẻ',
text:'Tuổi tác chỉ là con số(mới lớp 7 mà làm như già lắm mẹ trẻ ơi). Điều quan trọng là giữ được tâm hồn trẻ và tinh thần lạc quan.'
},
3:{
emoji:'💪',
title:'Chăm sóc bản thân',
text:'Đừng quên dành thời gian chăm sóc bản thân. Khi Thong khỏe mạnh và hạnh phúc thì mọi thứ xung quanh cũng trở nên tốt đẹp.'
},
4:{
emoji:'🌹',
title:'Rực rỡ như hoa Hồng',
text:'Hoa hồng tượng trưng cho vẻ đẹp ,sự mạnh mẽ,vv. Chúc Thong luôn tự tin và tỏa sáng.'
}
};

/* =============================
FLOATING HEART
============================= */

function createHeart(){

if(document.querySelectorAll(".floating-heart").length > 25) return;

const heart=document.createElement("div");
heart.className="floating-heart";
heart.innerHTML="💖";

heart.style.left=Math.random()*100+"vw";
heart.style.fontSize=(18+Math.random()*22)+"px";
heart.style.animationDuration=(3+Math.random()*3)+"s";

document.body.appendChild(heart);

setTimeout(()=>heart.remove(),6000);

}

/* =============================
FALLING FLOWER
============================= */

function createFlower(){

if(document.querySelectorAll(".falling-flower").length > 20) return;

const flower=document.createElement("div");

flower.className="falling-flower";
flower.innerHTML="🌸";

flower.style.left=Math.random()*100+"vw";
flower.style.animationDuration=(6+Math.random()*4)+"s";

document.body.appendChild(flower);

setTimeout(()=>flower.remove(),10000);

}

/* =============================
SPARKLE EXPLOSION
============================= */

function explosion(){

for(let i=0;i<10;i++){

const spark=document.createElement("div");

spark.className="sparkle";
spark.innerHTML="✨";

let x=(Math.random()-0.5)*300+"px";
let y=(Math.random()-0.5)*300+"px";

spark.style.setProperty("--x",x);
spark.style.setProperty("--y",y);

spark.style.left="50%";
spark.style.top="50%";

document.body.appendChild(spark);

setTimeout(()=>spark.remove(),1500);

}

}

/* =============================
LOVE EFFECTS
============================= */

function startLoveEffects(){

if(effectsStarted) return;

effectsStarted=true;

explosion();

for(let i=0;i<15;i++){
setTimeout(createHeart,i*180);
}

setInterval(createFlower,isMobile?1500:1100);

}

/* =============================
CARD CLICK
============================= */

function setupCardClickListeners(){

const clickableCards=document.querySelectorAll(".clickable-card");

clickableCards.forEach(card=>{

card.addEventListener("click",function(){

const cardNum=this.getAttribute("data-card");
const detail=cardDetails[cardNum];

if(detail){

document.getElementById("cardDetailEmoji").textContent=detail.emoji;
document.getElementById("cardDetailTitle").textContent=detail.title;
document.getElementById("cardDetailText").textContent=detail.text;

document.getElementById("cardDetailModal").style.display="block";

}

});

});

}

/* =============================
CARD DETAIL MODAL CLOSE
============================= */

function setupCardDetailModal(){

const modal=document.getElementById("cardDetailModal");

document.getElementById("closeCardDetailBtn").onclick=()=>{
modal.style.display="none";
};

document.getElementById("closeCardDetailModal").onclick=()=>{
modal.style.display="none";
};

window.addEventListener("click",function(e){

if(e.target===modal){
modal.style.display="none";
}

});

}

/* =============================
SCROLL ANIMATION
============================= */

function animateCardsOnScroll(){

const cards=document.querySelectorAll(".card");

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("visible");

if(showFinalCard && entry.target===cards[3]){

setTimeout(()=>{

const surpriseCard=document.getElementById("surpriseCard");

surpriseCard.style.display="block";

observer.observe(surpriseCard);

startLoveEffects();

},400);

}

}

});

},{threshold:0.3});

cards.forEach(card=>observer.observe(card));

}

/* =============================
EASTER EGG
============================= */

const nicknameBtn=document.getElementById("nicknameBtn");

if(nicknameBtn){

nicknameBtn.onclick=function(){

const userInput=prompt("Nhập tên để mở khóa:");

if(!userInput) return;

const normalized=userInput.toLowerCase().replace(/\s+/g,"");

const validNames=[
"thanh",
"thanhnguyen",
"nguyenchinthanh",
"chinthanh"
];

if(validNames.includes(normalized)){

showFinalCard=true;

alert("✨ Đúng rồi! Lướt xuống cuối để thấy bất ngờ");

}else{

alert("❌ Sai tên rồi");

}

};

}

/* =============================
DON'T PRESS BUTTON
============================= */

const dontPressBtn=document.getElementById("dontPressBtn");
const dontPressModal=document.getElementById("dontPressModal");
const dontPressTitle=document.getElementById("dontPressTitle");
const dontPressText=document.getElementById("dontPressText");
const dontPressImage=document.getElementById("dontPressImage");

if(dontPressBtn){

dontPressBtn.onclick=function(){

dontPressPressCount++;

if(dontPressPressCount===1){

dontPressTitle.textContent="😭";
dontPressText.textContent="đừng bấm mà 😭";
dontPressImage.style.display="none";

}

else if(dontPressPressCount===2){

dontPressTitle.textContent="😭💖";
dontPressText.textContent="đã bảo đừng bấm mà , tặng bông hoa nè 🌹";

dontPressImage.src="anh-meme-tang-hoa.jpg";

dontPressImage.style.display="block";

}

else{

dontPressPressCount=0;

dontPressTitle.textContent="😭";
dontPressText.textContent="đừng bấm mà 😭";
dontPressImage.style.display="none";

}

dontPressModal.style.display="block";

};

}

/* đóng modal */

document.getElementById("closeDontPressBtn").onclick=function(){
dontPressModal.style.display="none";
};

document.getElementById("closeDontPressModal").onclick=function(){
dontPressModal.style.display="none";
};

window.addEventListener("click",function(e){

if(e.target===dontPressModal){
dontPressModal.style.display="none";
}

});

/* =============================
PARALLAX (OPTIMIZED)
============================= */

let ticking=false;

window.addEventListener("scroll",()=>{

if(!ticking){

window.requestAnimationFrame(()=>{

const bg=document.getElementById("backgroundSlide");

if(bg){

let scroll=window.pageYOffset;

bg.style.backgroundPosition="center "+scroll*0.35+"px";

}

ticking=false;

});

ticking=true;

}

});

/* =============================
FALLING HEARTS
============================= */

function createFallingHeart(){

if(document.querySelectorAll(".falling-heart").length > 35) return;

const heart=document.createElement("div");

heart.className="falling-heart";
heart.innerHTML="💖";

heart.style.position="fixed";
heart.style.top="-20px";
heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(14+Math.random()*20)+"px";
heart.style.pointerEvents="none";
heart.style.zIndex="9999";

const duration=5+Math.random()*4;

heart.style.animation=`fallHeart ${duration}s linear`;

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},duration*1000);

}

/* tim rơi */

setInterval(createFallingHeart,isMobile?700:500);

/* =============================
INIT
============================= */

document.addEventListener("DOMContentLoaded",function(){

setupCardClickListeners();
setupCardDetailModal();
animateCardsOnScroll();

});

document.documentElement.style.scrollBehavior="smooth";