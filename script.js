
// Mobile Menu
let menuBtn = document.getElementById("menuBtn");
let navMenu = document.getElementById("navMenu");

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

// Contact Form
let contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        alert("Please fill all the fields.");
    }
    else if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email address.");
    }
    else {
        alert("Thank you " + name + "! Your message has been submitted.");

        contactForm.reset();
    }
});
