const emailInput=document.getElementById("email");
const alertMassages=document.getElementsByClassName("alert-massage");

emailInput.addEventListener("input",function (){
    const emailValue=emailInput.value.trim();
    const emailAlert=alertMassages[0];
    const emailValidation=alertMassages[1];

    if(emailValue===""){
        emailAlert.textContent="*This Field(email) is required";
        emailValidation.textContent = "";
    }
    else if(emailInput.value !== "yousef@gmail.com"){
        emailValidation.textContent = "*The email not valid";
        emailAlert.textContent="";
    }
    else{
        emailAlert.textContent="";
        emailValidation.textContent = "";
    }

})


function validation(event){
    const inputs=document.getElementsByClassName('input');
    const alertMassages=document.getElementsByClassName('alert-massage');
    const alertBoth=document.getElementById('alert');
    const emailInput=inputs[0];
    const passwordInput=inputs[1];
    const emailAlert=alertMassages[0];
    const emailValidation=alertMassages[1];
    const passwordAlert=alertMassages[2];
    const emailValue=emailInput.value.trim();
    const passwordValue=passwordInput.value.trim();


    if(emailValue===""&&passwordValue===""){
        emailAlert.textContent="*This Field(email) is required";
        passwordAlert.textContent="*This Field(password) is required";
        alertBoth.textContent="*One or more required field(s) are missing";
        emailValidation.textContent="";
        event.preventDefault();
    }
    else if(emailValue===""&&!(passwordValue==="")){
        emailAlert.textContent="*This Field(email) is required";
        passwordAlert.textContent="";
        alertBoth.textContent="*One or more required field(s) are missing";
        emailValidation.textContent="";
        event.preventDefault();
    }
    else if(!(emailValue==="")&&passwordValue===""){
        emailAlert.textContent="";
        passwordAlert.textContent="*This Field(password) is required";
        alertBoth.textContent="*One or more required field(s) are missing";
        emailValidation.textContent="";
        event.preventDefault();
    }
    else {
        if (emailInput.value !== "yousef@gmail.com" && !(emailValue === "")) {
            emailValidation.textContent = "*The email not valid";
            emailAlert.textContent = "";
            event.preventDefault();
        } else {
            emailAlert.textContent = "";
            passwordAlert.textContent = "";
            alertBoth.textContent = "";
            emailValidation.textContent = "";
        }
    }

}