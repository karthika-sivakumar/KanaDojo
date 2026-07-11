// Sign up a new user
function signup(){

const user = document.getElementById("signupUser").value.trim();
const pass = document.getElementById("signupPass").value.trim();

if(user === "" || pass === ""){
alert("Please fill all fields.");
return;
}

let users = JSON.parse(localStorage.getItem("users")) || {};

if(users[user]){
alert("Username already exists.");
return;
}

users[user] = pass;
localStorage.setItem("users", JSON.stringify(users));

alert("Account created successfully!");

window.location.href = "login.html";

}

// Login user
function login(){

const user = document.getElementById("loginUser").value.trim();
const pass = document.getElementById("loginPass").value.trim();

const users = JSON.parse(localStorage.getItem("users")) || {};

if(users[user] && users[user] === pass){

localStorage.setItem("currentUser", user);

alert("Login successful!");

window.location.href = "index.html";

}else{

alert("Invalid username or password.");

}

}

// Logout user
function logout(){

localStorage.removeItem("currentUser");

window.location.href = "login.html";

}

// Redirect logged-in users
function redirectIfLoggedIn(){

const currentUser = localStorage.getItem("currentUser");

if(currentUser){
window.location.href = "index.html";
}

}

// Protect pages
function requireLogin(){

const currentUser = localStorage.getItem("currentUser");

if(!currentUser){
window.location.href = "login.html";
}

}

// Show or hide password
function togglePassword(inputId, button){

const input = document.getElementById(inputId);

const icon = button.querySelector("i");

if(input.type === "password"){

input.type = "text";

icon.classList.remove("fa-eye");
icon.classList.add("fa-eye-slash");

}else{

input.type = "password";

icon.classList.remove("fa-eye-slash");
icon.classList.add("fa-eye");

}

}