




function cl(){

const now=new Date();
let hours =now.getHours();
const mer=hours>=12 ?"PM":"AM"
hours=hours%12 || 12;
hours=hours.toString().padStart(2,'0');
const m=now.getMinutes().toString().padStart(2,'0');
const s=now.getSeconds().toString().padStart(2,'0');
let tm=`${hours}:${m}:${s} ${mer}`
 document.getElementById("clock").textContent=tm
 }
 cl()
 setInterval(cl,1000);