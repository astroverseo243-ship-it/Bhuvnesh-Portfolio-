// MENU BUTTON

let menuIcon = document.querySelector("#main-menu");
let navbar = document.querySelector(".navbar");
menuIcon.onclick = () => {
    menuIcon.classList.toggle("bx-x");
    navbar.classList.toggle("active");
};


// CLOSE MENU AFTER CLICK

document.querySelectorAll(".navbar a").forEach(link => {
    link.onclick = () => {
        menuIcon.classList.remove("bx-x");
        navbar.classList.remove("active");
    };
});



// STICKY HEADER + ACTIVE LINK

let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll(".navbar a");
let header = document.querySelector(".header");
window.onscroll = () => {
    header.classList.toggle("sticky", window.scrollY > 100);
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute("id");
        if(top >= offset && top < offset + height){
            navLinks.forEach(link => {
                link.classList.remove("active");
            });

            let active = document.querySelector(
                '.navbar a[href*="' + id + '"]'
            );

            if(active){
                active.classList.add("active");
            }
        }
   });
};



// HERO TEXT LOOP

let changingText = document.querySelector("#changing-text");
if(changingText){
let words = [
"Student",
"Web Developer",
"Graphic Designer"
];
let index = 0;
setInterval(()=>{
changingText.innerHTML = words[index];
index++;
if(index >= words.length){
index = 0;
}
},2000);
}

// ABOUT READ MORE
let readMoreBtn = document.querySelector("#read-more");
let moreText = document.querySelector("#more-text");
if(readMoreBtn && moreText){
moreText.style.display="none";
readMoreBtn.onclick = () => {
if(moreText.style.display === "block"){
moreText.style.display="none";
readMoreBtn.innerHTML="Read More";
}else{
moreText.style.display="block";
readMoreBtn.innerHTML="Read Less";
}
};
}

// SERVICE READ MORE
let serviceButtons = document.querySelectorAll(".service-btn");
serviceButtons.forEach(btn=>{
btn.onclick = ()=>{
let text = btn.parentElement.querySelector(".service-more");
if(text.style.display === "block"){
text.style.display="none";
btn.innerHTML="Read More";
}else{
text.style.display="block";
btn.innerHTML="Read Less";
}
};
});

// SCROLL REVEAL
if(typeof ScrollReveal !== "undefined"){
ScrollReveal({
distance:"50px",
duration:1000,
delay:200
});
ScrollReveal().reveal(
".home-content,.heading",
{origin:"top"}
);
ScrollReveal().reveal(
".home-img,.services-box,.portfolio-box",
{origin:"bottom"}
);
ScrollReveal().reveal(
".about-img",
{origin:"left"}
);
ScrollReveal().reveal(
".about-content,.contact form",
{origin:"right"}
);
}

// EMAIL JS CONTACT FORM
emailjs.init({
    publicKey: "zVKjO-sq2oRdFOCrz",
});
const form = document.getElementById("contact-form");
form.addEventListener("submit", function(e){
    e.preventDefault();
   emailjs.sendForm(
        "service_esungn5",
        "template_rh8ax3c",
        this
    )
    .then(function(){
        alert("Message Sent Successfully!");
        form.reset();
    })
    .catch(function(error){
        alert("Message Failed!");
        console.log(error);
    });
});