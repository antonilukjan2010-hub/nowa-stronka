const password = document.querySelector(".password")
const p = document.querySelector(".p")
const checkbox = document.querySelector(".checkbox")
const letters = /[a-z]/i;
const numbers = /[0-9]/;
const special = /[!@#$%^&*()]/;
const minValue = 10;

newFunction()

function newFunction() {
    password.addEventListener("click", function () { })
    {
        if (checkbox.checked) {
            password.type = "text"
        }
        else {
            password.type = "password"
        }
    }
}


checkbox.addEventListener("click", newFunction)

function showMsg() {
    if(password.value.length > minValue && password.value.match(letters) && password.value.match(numbers)  && password.value.match(special)){
        p.textContent = "Masz zajebiste hasło🤗"
        p.style.color = "lime"
    }
    else if(password.value.length > minValue && password.value.match(letters) && password.value.match(numbers))
    {
        p.textContent = "Masz dobre hasło🙄"
        p.style.color = "blue"
    }
    else {
        p.textContent = "Masz słabe hasło😫"
        p.style.color = "tomato"
    }

}

function checkpassword() {
    if(password != ""){
        showMsg()
    }
    else if(password = ""){
        p.textContent = "Musisz wpisać hasło"
        p.style.color = ""
    }
}
password.addEventListener("keyup", checkpassword)