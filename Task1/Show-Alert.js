function showAlert(event){
    const input=document.getElementsByClassName('input');
    const alertMassage=document.getElementsByClassName('alert-massage');
    const alertBoth=document.getElementById('alert');
    const emailInput=input[0];
    const passwordInput=input[1];
    const emailAlert=alertMassage[0];
    const emailValidation=alertMassage[1];
    const passwordAlert=alertMassage[2];


    if(emailInput.value.trim()===""&&passwordInput.value.trim()===""){
        emailAlert.textContent="*This Field(email) is required";
        passwordAlert.textContent="*This Field(password) is required";
        alertBoth.textContent="*One or more required field(s) are missing";
        emailValidation.textContent="";
        event.preventDefault();
    }
    else if(emailInput.value.trim()===""&&!(passwordInput.value.trim()==="")){
        emailAlert.textContent="*This Field(email) is required";
        passwordAlert.textContent="";
        alertBoth.textContent="*One or more required field(s) are missing";
        emailValidation.textContent="";
        event.preventDefault();
    }
    else if(!(emailInput.value.trim()==="")&&passwordInput.value.trim()===""){
        emailAlert.textContent="";
        passwordAlert.textContent="*This Field(password) is required";
        alertBoth.textContent="*One or more required field(s) are missing";
        emailValidation.textContent="";
        event.preventDefault();
    }
    else {
        if (emailInput.value !== "yousef@gmail.com" && !(emailInput.value.trim() === "")) {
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