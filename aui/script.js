const registerBtn = document.getElementById("registerBtn")



/* RUNNING BUTTON */

registerBtn.addEventListener("mouseover",function(){

let x=Math.random()*400
let y=Math.random()*200

registerBtn.style.left=x+"px"
registerBtn.style.top=y+"px"

})



/* NAME MASKING */

document.getElementById("nameInput").addEventListener("input",function(){

this.value="*****"

})



/* REGISTER CLICK */

registerBtn.onclick=function(){

document.getElementById("registerPage").classList.remove("active")

document.getElementById("captchaPage").classList.add("active")

let num=Math.floor(Math.random()*9000+1000)

document.getElementById("captchaNumber").innerText="Write "+num+" using constants"

}



/* CAPTCHA ACCEPT ANYTHING */

function goHome(){

document.getElementById("captchaPage").classList.remove("active")

document.getElementById("homePage").classList.add("active")

}



/* PRODUCT OPEN */

function openProduct(){

document.getElementById("homePage").classList.remove("active")

document.getElementById("productPage").classList.add("active")

spawnAds()

}



/* 10 POPUPS AT SAME TIME */

function spawnAds(){

for(let i=0;i<10;i++){

let ad=document.createElement("div")

ad.className="popup"

ad.style.left=Math.random()*80+"%"

ad.style.top=Math.random()*80+"%"

ad.innerHTML="<span class='close'>X</span><p>🔥 BUY NOW 🔥</p>"

document.body.appendChild(ad)

ad.querySelector(".close").onclick=function(){

ad.remove()

}

}

}



/* ORDER FAIL */

function orderFail(){

alert("You took too long to order. Order will not be placed.")

}



/* CART FAIL */

function cartFail(){

let cart=document.getElementById("cartAnimation")

cart.style.display="block"

let pos=0

let fall=setInterval(function(){

pos+=10

cart.style.transform="translateY("+pos+"px)"

if(pos>350){

clearInterval(fall)

alert("here u go")

}

},50)

}