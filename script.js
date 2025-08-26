var a = document.querySelector("h2")
var b = document.querySelector("button")
var click = 0
b.addEventListener("click",function(){
    if(click == 0){
       a.innerHTML = "Friends"
       a.style.color = "green"
       b.innerHTML = "Remove Friend"
       click = 1
    }else{
        a.innerHTML = "Strangers"
        a.style.color = "red"
        b.innerHTML = "Follow me"
        click = 0
    }
})

