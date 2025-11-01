var arr = [
    {dp:"https://media.istockphoto.com/id/864485500/photo/beautiful-woman-in-stylish-hat-on-the-street-in-the-city.webp?a=1&s=612x612&w=0&k=20&c=nTb6TpYhDr4eNrP4rR06a_Ia4rda6qPyyyhiTJl7rUc=",story:"https://images.unsplash.com/photo-1761852281574-48d871a41ee4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687"},
    {dp:"https://images.unsplash.com/photo-1752074211535-b1741213b0cb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fG1vZGVsJTIwcGhvdG9zfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600",story:"https://images.unsplash.com/photo-1761206669487-9be275ceb546?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=685"},
    {dp:"https://images.unsplash.com/photo-1614425640886-5fe51c397c98?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bW9kZWwlMjBwaG90b3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",story:"https://plus.unsplash.com/premium_photo-1761667309133-a2733d593bbd?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw2MXx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=600"},
    {dp:"https://images.unsplash.com/photo-1752074211847-146561308318?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bW9kZWwlMjBwaG90b3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",story:"https://images.unsplash.com/photo-1761864534000-337153e88c92?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687"},

]
var storiyan = document.querySelector("#storiyan")
var clutter = "";
arr.forEach(function(elem,idx){
    clutter += `<div class="story">
                <img id="${idx}" src = "${elem.dp} " alt="">
            </div> `;

});

storiyan.innerHTML = clutter;


storiyan.addEventListener("click",function(dets){
document.querySelector("#full-screen").style.display = "block"
document.querySelector("#full-screen").style.backgroundImage = `url(${arr[dets.target.id].story})`
                  

setTimeout(function(){
document.querySelector("#full-screen").style.display = "none"
},1000)
});