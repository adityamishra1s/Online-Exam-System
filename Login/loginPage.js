
function login(){

let role = document.getElementById("role").value;
let user = document.getElementById("username").value;
let pass = document.getElementById("password").value;

if(role=="student" && user=="student" && pass=="123"){
alert("Student Login Successful");
window.location="../Student&Admin/Student.html";
}

else if(role=="admin" && user=="admin" && pass=="123"){
alert("Admin Login Successful");
window.location="../Student&Admin/Admin.html";
}

else{
alert("Invalid Login");
}

}