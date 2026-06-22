
// Animation khi scroll

const sections = document.querySelectorAll("section");


window.addEventListener("scroll",()=>{


sections.forEach(section=>{


let top = window.scrollY;

let offset = section.offsetTop - 500;


if(top > offset){

section.style.opacity="1";

section.style.transform="translateY(0)";

}


});


});





// Welcome message

window.onload=function(){

console.log(
"Welcome to Buu.Design Portfolio"
);

}