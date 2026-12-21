
// Mobile Menu
let menuBtn = document.getElementById("menuBtn");
let navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {

    navLinks.classList.toggle("active");

});

// Close menu after clicking a link
let navItems = document.querySelectorAll(".nav-links a");

for (let i = 0; i < navItems.length; i++) {

    navItems[i].addEventListener("click", function() {

        navLinks.classList.remove("active");

    });

}


// Contact Form
let contactForm = document.getElementById("contactForm");

let formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name == "" || email == "" || message == "") {

        formMessage.innerText = "Please fill all the fields.";

    } else {

        formMessage.innerText = "Thank you " + name + "! Your message has been entered successfully.";

        contactForm.reset();

    }

});
