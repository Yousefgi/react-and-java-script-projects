
const inputs=document.getElementsByClassName('input');
const alertMassages=document.getElementsByClassName('alert-massage');
const alertBoth=document.getElementById('alert');
const btn=document.getElementById('btn');
const emailInput=inputs[0];
const passwordInput=inputs[1];
const emailAlert=alertMassages[0];
const emailValidation=alertMassages[1];
const passwordAlert=alertMassages[2];
const passwordValidation=alertMassages[3];

let flag=false;

//real-time-validation-email
emailInput.addEventListener("input",function (){
    if(!flag){return;}
    const emailValue=emailInput.value.trim();
    const passwordValue=passwordInput.value.trim();
    const emailAlert=alertMassages[0];
    const emailValidation=alertMassages[1];

    if(emailValue!==""&&passwordValue!==""){
        alertBoth.textContent="";
    }
    if(emailValue===""){
        emailAlert.textContent="";
        emailValidation.textContent = "";
    }
    else if(emailInput.value !== "yousef@gmail.com"){
        emailValidation.textContent = "*Enter a valid email address";
        emailAlert.textContent="";

    }
    else{
        alertBoth.textContent="";
        emailAlert.textContent="";
        emailValidation.textContent = "";
    }

})
//real-time-validation-password
passwordInput.addEventListener("input",function (){
    if(!flag){return}
    const passwordValue=passwordInput.value.trim();
    const emailValue=emailInput.value.trim();
    const passwordAlert=alertMassages[2];
    const passwordValidation=alertMassages[3];

    if(emailValue!==""&&passwordValue!==""){
        alertBoth.textContent="";
    }
    if(passwordValue===""){
        passwordAlert.textContent="";
        passwordValidation.textContent = "";
    }
    else if(passwordValue !== "123456"){
        passwordValidation.textContent = "*Enter a valid password";
        passwordAlert.textContent="";

    }
    else{

        passwordAlert.textContent="";
        passwordValidation.textContent = "";
    }

})
function checkEmail(event){
    const emailValue=emailInput.value.trim();
    if(emailValue!=="yousef@gmail.com"){
        emailValidation.textContent="*This email wrong";
        alertBoth.textContent="*The email or password are not valid";
        event.preventDefault();
    }else{
        emailValidation.textContent="";
    }
}
function checkPassword(event){
    const passwordValue=passwordInput.value.trim();
    if(passwordValue!=="123456"){
        passwordValidation.textContent="*This password wrong";
        alertBoth.textContent="*The email or password are not valid";
        event.preventDefault();
    }else {
        passwordValidation.textContent="";
    }
}
function validation(event){
    flag=true;
    const emailValue=emailInput.value.trim();
    const passwordValue=passwordInput.value.trim();

    if(emailValue===""&&passwordValue===""){
        emailAlert.textContent="*This Field(email) is required";
        passwordAlert.textContent="*This Field(password) is required";
        alertBoth.textContent="*One or more required field(s) are missing";
        emailValidation.textContent="";
        passwordValidation.textContent="";
        event.preventDefault();
    }
    else if(emailValue===""&&!(passwordValue==="")){
        checkPassword(event);
        emailAlert.textContent="*This Field(email) is required";
        passwordAlert.textContent="";
        alertBoth.textContent="*One or more required field(s) are missing";
        emailValidation.textContent="";
        event.preventDefault();
    }
    else if(!(emailValue==="")&&passwordValue===""){
        checkEmail(event);
        emailAlert.textContent="";
        passwordAlert.textContent="*This Field(password) is required";
        alertBoth.textContent="*One or more required field(s) are missing";
        passwordValidation.textContent="";
        event.preventDefault();
    }
    else {
       checkEmail(event);
       checkPassword(event);
            emailAlert.textContent = "";
            passwordAlert.textContent = "";
            //alertBoth.textContent = "";

    }

}