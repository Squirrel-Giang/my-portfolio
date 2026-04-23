const exampleUsername="admin";
const examplePassword="123456"

function checklogin() {
const userInput=document.querySelector("#username").value;
const passwordInput=document.querySelector("#password").value;

if (userInput === exampleUsername && passwordInput === examplePassword) {
    alert("Dang nhap thanh cong");
} else {
    alert("sai ten dang nhap hoac mat khau");
}
}