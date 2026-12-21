
let menuBtn = document.getElementById("menuBtn");
let navMenu = document.getElementById("navMenu");

// Mobile menu
menuBtn.addEventListener("click", function() {

    navMenu.classList.toggle("show");

});

// Close menu after clicking a link
let navLinks = navMenu.getElementsByTagName("a");

for (let i = 0; i < navLinks.length; i++) {

    navLinks[i].addEventListener("click", function() {

        navMenu.classList.remove("show");

    });

}
