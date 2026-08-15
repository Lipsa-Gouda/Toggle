let modeBtn = document.querySelector("#mode");
let currMode ="light";//dark
let body = document.querySelector("body");

modeBtn.addEventListener( "click", ()=>
{
    if(currMode==="light"){
        currMode="dark";
        // document.querySelector("body").style.background="black";
        body.classList.add("dark");
        body.classList.remove("light");
    }
    else{
        currMode="light";
        // document.querySelector("body").style.background="white";
        body.classList.add("light");
        body.classList.remove("dark");
    
    }
    console.log(currMode);
})