// Welcome message in browser console
console.log("Welcome to my Portfolio!");
// Back to Top Button
const backToTop = document.getElementById("backToTop");

// Show button when scrolling
window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

// Scroll to top when clicked
backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
// Contact Form Validation
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

  // Check empty fields
if (name === "" || email === "" || subject === "" || message === "") {
    formStatus.textContent = "Please fill all the fields.";
    return;
}

// Check email format
const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

if (!emailPattern.test(email)) {
    formStatus.textContent = "Please enter a valid email address.";
    return;
}

// Check name
if (!/^[\p{L}\s.'’-]+$/u.test(name)) {
    formStatus.textContent = "Name should contain only letters.";
    return;
}

// Check subject
if (!/\p{L}/u.test(subject)) {
    formStatus.textContent = "Please enter a valid subject.";
    return;
}

// Check message
if (!/\p{L}/u.test(message)) {
    formStatus.textContent = "Please enter a valid message.";
    return;
}

    formStatus.textContent = "Your form has been submitted successfully!";
    formStatus.style.color = "#b98cff";

    contactForm.reset();
});