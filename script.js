var num = document.querySelector(".val");
var incBTN = document.querySelector(".inc-btn");
var decBTN = document.querySelector(".dec-btn");
var resetBTN = document.querySelector(".reset");
var count = 0;

incBTN.addEventListener("click", function(){
    count++;
    num.innerHTML = count;
})

decBTN.addEventListener("click", function(){
    count--;
    num.innerHTML = count;
})

resetBTN.addEventListener("click", function(){
    count = 0;
    num.innerHTML = count;
})