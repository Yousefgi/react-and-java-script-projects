const addEmployeeBtn = document.getElementById("submit-btn")as HTMLButtonElement;
const nameMassageError = document.getElementById("error-message-name") as HTMLParagraphElement;
const emailMassageError = document.getElementById("error-message-email") as HTMLParagraphElement;
const ageMassageError = document.getElementById("error-message-age") as HTMLParagraphElement;
const departmentMassageError = document.getElementById("error-message-department") as HTMLParagraphElement;
const nameInput=document.getElementById("name-input") as HTMLInputElement;
const emailInput=document.getElementById("email-input") as HTMLInputElement;
const ageInput=document.getElementById("age-input") as HTMLInputElement;
const departmentInput=document.getElementById("department-input") as HTMLInputElement;
const addMassageError = document.getElementById("error-message-add") as HTMLParagraphElement;
const employeeTableBody = document.getElementById("employees-table-body") as HTMLTableSectionElement;
const searchInput = document.getElementById("search-input") as HTMLInputElement;
const pageNumber=document.getElementById("page-num") as HTMLSpanElement;
const prevBtn = document.getElementById("prev-btn") as HTMLButtonElement;
const nextBtn = document.getElementById("next-btn") as HTMLButtonElement;
const pagination=document.getElementById("pagination") as HTMLDivElement;
const erMessage=document.getElementById("er-massage") as HTMLParagraphElement;


const employeePerPage:number=6;
let currentPage=1;

let rowEdit:HTMLTableRowElement|null=null;

interface Employee {
    name: string;
    email: string;
    age: string,
    department: string;
}

let nameAndDepartment:Employee[]=[];

pagination.style.display = "none";
erMessage.style.display="none";

nameAndDepartment=JSON.parse(<string>localStorage.getItem("employees")||"[]");

const renderPage=(page:number)=>{

    if(nameAndDepartment.length==0){
        erMessage.style.display="block";
        erMessage.textContent="No Employee In The List"
    }else{
        erMessage.style.display="none";
    }
    if (page >= Math.ceil(nameAndDepartment.length / employeePerPage)) {
        nextBtn.style.display = "none";
    } else {
        nextBtn.style.display = "flex";
    }

    if(page==1){
        prevBtn.style.display="none";
        console.log(page);
    }else{
        prevBtn.style.display="flex";
    }
    if(nameAndDepartment.length>6){
        pagination.style.display="flex";
    }else if(nameAndDepartment.length==0) {

    }else {
        pagination.style.display="none";
    }
    const start = (page - 1) * employeePerPage;
    const end = start + employeePerPage;
    const pageEmployees = nameAndDepartment.slice(start, end);

    employeeTableBody.innerHTML = "";

    pageEmployees.forEach((emp, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${emp.name}</td>
            <td>${emp.age}</td>
            <td>${emp.email}</td>
            <td>${emp.department}</td>
            <td>
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Delete</button>
            </td>
        `;


        row.querySelector(".edit-btn")!.addEventListener("click", () => {
            rowEdit = row;
            nameInput.value = emp.name;
            ageInput.value = emp.age;
            emailInput.value = emp.email;
            departmentInput.value = emp.department;

            addMassageError.textContent = "";
            nameMassageError.textContent = "";
            emailMassageError.textContent = "";
            ageMassageError.textContent = "";
            departmentMassageError.textContent = "";
        });

       
        row.querySelector(".delete-btn")!.addEventListener("click", () => {
            const globalIndex = start + index;
            nameAndDepartment.splice(globalIndex, 1);
            storeEmployeeInLocalStorage();
            renderPage(currentPage);
        });

        employeeTableBody.appendChild(row);
    });

    pageNumber.innerText = page.toString();
}

prevBtn.addEventListener("click", ()=>{
    prev();
})

nextBtn.addEventListener("click", ()=>{
    nex();
})

const prev=()=>{
    if(currentPage>1){
        currentPage--;
        renderPage(currentPage);
    }
}

const nex=()=>{
    if(currentPage<Math.ceil(nameAndDepartment.length/employeePerPage)) {
        currentPage++;
        renderPage(currentPage);
    }
}

renderPage(1);

const checkFillField = (event:Event):boolean=>{
    nameMassageError.textContent="";
    ageMassageError.textContent="";
    departmentMassageError.textContent="";
    emailMassageError.textContent="";
let flag:boolean=true;

    if(nameInput.value.trim() == ""){
        nameMassageError.textContent = "Please enter employee name.";
       flag=false;
    }
    if(emailInput.value.trim() == ""||!(emailInput.value.includes("@"))){
        emailMassageError.textContent = "Please enter employee email.";
       flag=false;
    }
    if(ageInput.value.trim() == ""){
        ageMassageError.textContent = "Please enter employee age.";
        flag=false;
    }
    if(departmentInput.value.trim() == ""){
        departmentMassageError.textContent = "Please enter employee department.";
       flag=false;
    }
    if(nameInput.value.trim()  == ""|| emailInput.value.trim() == ""|| ageInput.value.trim() == ""|| departmentInput.value.trim() == ""){
        addMassageError.textContent = "One Or All Filed Are Missing.";
       flag=false;
    }
    if(!flag){
        event.preventDefault();
        return flag;
    }

        return flag;

}

addEmployeeBtn.addEventListener("click", (event) => {
        if(checkFillField(event)) {
            if(rowEdit){
                const columnEdit=rowEdit.querySelectorAll("td");
                columnEdit[0]!.innerText=nameInput.value;
                columnEdit[1]!.innerText=ageInput.value;
                columnEdit[2]!.innerText=emailInput.value;
                columnEdit[3]!.innerText=departmentInput.value;

                const index=Array.from(employeeTableBody.children).indexOf(rowEdit);

                nameAndDepartment[index]={
                        name:nameInput.value,
                        age:ageInput.value,
                        email:emailInput.value,
                        department:departmentInput.value
                }

                storeEmployeeInLocalStorage();
                addMassageError.textContent="";

                rowEdit=null;
            }else {
                nameAndDepartment.push(
                    {
                        name:nameInput.value,
                        age:ageInput.value,
                        email:emailInput.value,
                        department:departmentInput.value
                    }
                );

               storeEmployeeInLocalStorage();
               renderPage(currentPage);
            }
            nameInput.value = "";
            emailInput.value = "";
            ageInput.value = "";
            departmentInput.value = "";
        }else{
           event.preventDefault();
        }
})

searchInput.addEventListener("input", () => {
    const value=searchInput.value;
    const filteredEmployees= nameAndDepartment.filter((employee) =>
        employee.name.toLowerCase().includes(value)||
        employee.department.toLowerCase().includes(value)
    );
  employeeTableBody.innerHTML="";
  filteredEmployees.forEach((emp:Employee) => {
      const htmlString = `
        <tr>
          <td>${emp.name}</td>
          <td>${emp.age}</td>
          <td>${emp.email}</td>
          <td>${emp.department}</td>
          <td>
            <button class="edit-btn" id="edit">Edit</button>
            <button class="delete-btn" id="delete">Delet</button>
          </td>
        </tr>
        `;

      employeeTableBody.innerHTML += htmlString;
  })
    if(employeeTableBody.innerHTML.length>0) {
        erMessage.style.display="none";
    }else{
        erMessage.style.display="block";
        pagination.style.display="none";
    }
})

/*employeeTableBody.addEventListener("click", (event) => {
    const target = event.target as HTMLElement;

    if(target.classList.contains("edit-btn")){
        rowEdit=target.closest("tr") as HTMLTableRowElement;
        const columnEdit=rowEdit?.querySelectorAll("td")!;
        const nameValue=columnEdit[0]!.innerText;
        const emailValue=columnEdit[2]!.innerText;
        const ageValue=columnEdit[1]!.innerText;
        const departmentValue=columnEdit[3]!.innerText;

        nameInput.value=nameValue;
        emailInput.value=emailValue;
        ageInput.value=ageValue;
        departmentInput.value=departmentValue;

        addMassageError.textContent="";
        nameMassageError.textContent="";
        emailMassageError.textContent="";
        ageMassageError.textContent="";
        departmentMassageError.textContent="";

    }
    if(target.classList.contains("delete-btn")){
        const rowRemove=target.closest("tr")!;
        const indexOfDelete=Array.from(employeeTableBody.children).indexOf(rowRemove);
        if(rowRemove){
            rowRemove.remove();
            nameAndDepartment.splice(indexOfDelete, 1);
            storeEmployeeInLocalStorage();
            renderPage(currentPage);
        }else alert("row not exist");
    }
})
*/
const checkIfAllFill=()=>{
    if(nameInput.value.trim() !==""&&emailInput.value.trim()!==""&&ageInput.value.trim()!==""&&departmentInput.value.trim()!==""){
        addMassageError.textContent="";
    }
}

nameInput.addEventListener("input", () => {
    checkIfAllFill();
    nameInput.value= nameInput.value.replace(/[^a-zA-Z]/g, "");
    if(nameInput.value.trim()  !== ""){
        nameMassageError.textContent = "";
    }
    else{
        nameMassageError.textContent = "Please enter employee name.";
    }
})

emailInput.addEventListener("input", () => {
    checkIfAllFill();
    if(emailInput.value.trim()!== ""){
        emailMassageError.textContent = "";
    }
    else{
        emailMassageError.textContent = "Please enter employee email.";
    }
})

ageInput.addEventListener("input", () => {
    checkIfAllFill();
    if(ageInput.value.trim() !== ""){
        ageMassageError.textContent = "";
    }
    else{
        ageMassageError.textContent = "Please enter employee age.";
    }
})

departmentInput.addEventListener("input", () => {
    checkIfAllFill();
    departmentInput.value= departmentInput.value.replace(/[^a-zA-Z]/g, "");
    if(departmentInput.value.trim() !== ""){
        departmentMassageError.textContent = "";
    }
    else{
        departmentMassageError.textContent = "Please enter employee department.";
    }
})

const storeEmployeeInLocalStorage=()=>{
    const employees=JSON.stringify(nameAndDepartment);
    localStorage.setItem('employees', employees);
}
