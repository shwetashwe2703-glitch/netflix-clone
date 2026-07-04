const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".question");

    question.addEventListener("click", () => {

        item.classList.toggle("active");

    });

});

const email = document.getElementById("email");
const button = document.getElementById("startBtn");
const error = document.getElementById("error-message");

button.addEventListener("click", () => {

    if(email.value === ""){
        error.textContent = "Email is required.";
    }

    else if(!email.checkValidity()){
        error.textContent = "Please enter a valid email address.";
    }

    else{
        error.textContent = "";
        alert("Welcome to Netflix!");
    }

});
const email2 = document.getElementById("email2");
const button2 = document.getElementById("startBtn2");
const error2 = document.getElementById("error-message2");

button2.addEventListener("click", () => {

    if(email2.value === ""){
        error2.textContent = "Email is required.";
    }

    else if(!email2.checkValidity()){
        error2.textContent = "Please enter a valid email address.";
    }

    else{
        error2.textContent = "";
        alert("Welcome to Netflix!");
    }

});