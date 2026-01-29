document.body.style.backgroundColor="green"
document.querySelector(".form").style.backgroundColor="white"

const entry_1=document.querySelector(".num1")
const entry_2=document.querySelector(".num2")
const swap=document.querySelector(".swap")
const clear=document.querySelector(".clear")


swap.addEventListener("click", function(){
    let number=entry_1.value
    entry_1.value=entry_2.value
    entry_2.value=number

})

clear.addEventListener("click", function(){
        entry_1.value="";
        entry_2.value="";}
)
