const text = ["Web Developer", "Freelancer", "FrontEnd Developer"]

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

function type(){
    if(
        count === text.length){
            count = 0;
        }
    
     
        currentText = text[count];
        letter = currentText.slice(0, ++index);

        document.getElementById("typing").textContent = letter;

        if(letter.length === currentText.length){
            count++
            index = 0;

            setTimeout(type, 1000)
        } else {
            setTimeout(type, 100)
        }
}
 type()



 const menuBtn = document.getElementById("menu-btn");
const navItems = document.querySelector(".nav-items");

menuBtn.addEventListener("click", () => {
  navItems.classList.toggle("active");
});


const navLinks = document.querySelectorAll(".nav-items a");

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navItems.classList.remove("active");
  });
});