var background=document.querySelector("#bd")
var btn=document.querySelector("#btn")
var icon=document.querySelector("#icon")
btn.addEventListener('click',()=>{
    if(btn.innerHTML==="ON"){
        background.classList.remove("dark")
        background.classList.add("light")
        btn.textContent=('OFF')
        icon.classList.add("ri-lightbulb-ai-fill")
       
    }
    else{
        background.classList.remove("light")
        background.classList.add("dark")
        btn.textContent=('ON')
        
        icon.classList.remove("ri-lightbulb-ai-fill")
    }
})