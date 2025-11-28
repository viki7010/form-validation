const form = document.getElementById("form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const password2 = document.getElementById("password2");

String.prototype.isEmail = function() {
    return !!this.match(/^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/);
};

function checkRequired(inputs) {
    inputs.forEach(element => {
        if (element.value.trim() === "") {
            const msg = element.getAttribute("data-name") + " is required";
            errorInput(element, msg);
        } else {
            successInput(element);
        }
    });
}

function errorInput(input, message) {
    const formGroup = input.parentElement;
    formGroup.className = "form-group error";

    const p = formGroup.querySelector('p');
    p.innerHTML = message;
}

function successInput(input) {
    const formGroup = input.parentElement;
    formGroup.className = "form-group success";

    const p = formGroup.querySelector('p');
    p.innerHTML = "";
}

function checkLength(input, min, max){
    const data = input.value.trim().length;
    if (data < min) {
        errorInput(input, `${input.getAttribute("data-name")} must be atleast greater than ${min} character`);
    } else if (data > max){
        errorInput(input, `${input.getAttribute("data-name")} must be atleast lesser than ${max} character`);
    }
    else {
        successInput(input);
    }
    
    }

    function  checkconfirmpassword(password, password2){
        if(password.value!=password2.value){
            errorInput(password2, `${password2.getAttribute("data-name")}does not match`);
        }

    }

function checkEmail(input){
    if(!input.value.trim().isEmail()){
        errorInput(input, `${input.getAttribute("data-name")} does not match`);
    }
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    checkRequired([username, email, password, password2]);
    checkLength(username, 5, 10);
    checkLength(password, 5, 10)
    checkconfirmpassword(password, password2);
    checkEmail(email);
});
