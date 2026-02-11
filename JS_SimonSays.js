let gameSeq=[];
let userSeq=[];
let btns=["yellow","purple","red","green"];

let started=false;
let level=0;
let h2=document.querySelector('h2');

document.addEventListener("keypress",function(){
    if(started==false){
        console.log("started");
        started=true;
    }

    levelUp();
});

function gameFlash(btn){
    btn.classList.add("gameflash");
    setTimeout(function(){
        btn.classList.remove("gameflash");
    },250);
}

function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}


function levelUp(){
    userSeq=[];
    level++;
    let btn=document.querySelectorAll(".btn");
    h2.innerText=`Level ${level}`;
    //random color generation
    let randIdx=Math.floor(Math.random()*4);
    let randColor=btns[randIdx];
    let randBtn=document.querySelector(`.${randColor}`);
    // console.log(randIdx);
    // console.log(randColor);
    // console.log(randBtn);
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randBtn);
}


function checkAns(idx){
    if(userSeq[idx]===gameSeq[idx]){
        if(userSeq.length==gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }else{
        h2.innerHTML=`Game Over! YOUR SCORE:${level-1}<br>Press Any Key to Restart`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },150)
        reset();
    }
}

let allbtns=document.querySelectorAll(".btn");

function btnpress(){
    let btn=this;
    userFlash(btn);
    userColor=btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length-1);
}

for(btn of allbtns){
    btn.addEventListener("click",btnpress);
}

function reset(){
    level=0;
    gameSeq=[];
    started=false;
    userSeq=[];
}