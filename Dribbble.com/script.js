let nav = document.querySelector("#sec-nav");

nav.style.maxHeight = "0px"

let toggle = () => {
    if(nav.style.maxHeight == "0px"){
    nav.style.maxHeight = "500px";
    
}
else{
    nav.style.maxHeight = "0px";
}
}