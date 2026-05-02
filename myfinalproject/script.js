/* ===== NAVIGATION ===== */
function show(id) {
  document.querySelectorAll(".section").forEach(s =>
    s.classList.remove("active")
  );
  document.getElementById(id).classList.add("active");
}

/* ===== USER SYSTEM ===== */

// Single users database (no duplicate!)
let users = {
  "admin@gmail.com": { password: "1234" },
  "user@gmail.com": { password: "abcd" }
};

let current = null;

function register() {
  let user = document.getElementById("user").value;
  let pass = document.getElementById("pass").value;

  if (user && pass) {
    users[user] = { password: pass };
    alert("Registered Successfully ✅");
  } else {
    alert("Enter details properly ❌");
  }
}

function login() {
  let user = document.getElementById("user").value;
  let pass = document.getElementById("pass").value;

 
  if (users[user] && users[user].password === pass) {
    // Successful login
    localStorage.setItem("currentUser", user);
    alert("Login Successful ✅");
    window.location.href = "home.html"; // redirect to profile/home page
  } else {
    // Invalid login
    alert("Invalid Email or Password ❌");
  }
}
/* ===== PAYMENT ===== */
function buy(name, price) {
  alert("Payment success for " + name + " ($" + price + ")");
}

/* ===== BMI ===== */
function calcBMI() {
  let h = document.getElementById("h").value;
  let w = document.getElementById("w").value;

  let height = h / 100;
  let bmi = w / (height * height);

  document.getElementById("bmiResult").innerText =
    "BMI: " + bmi.toFixed(2);
}

/* ===== PROGRESS ===== */
let progress = 0;

function updateProgress() {
  progress += 20;
  if (progress > 100) progress = 100;

  document.getElementById("progressFill").style.width =
    progress + "%";
}

/* ===== CHATBOT ===== */
function toggleChat() {
  let chatbox = document.getElementById("chatbox");

  chatbox.style.display =
    chatbox.style.display === "flex" ? "none" : "flex";
}

function sendMsg() {
  let msg = document.getElementById("msg");
  let msgs = document.getElementById("msgs");

  let text = msg.value;

  msgs.innerHTML += "<div>You: " + text + "</div>";

  let reply = "Try chest workout";

  if (text.includes("legs")) reply = "Do squats";
  if (text.includes("back")) reply = "Deadlifts are great";

  setTimeout(() => {
    msgs.innerHTML += "<div>Bot: " + reply + "</div>";
  }, 500);

  msg.value = "";
}
// local storage 
localStorage.setItem("currentUser", user);
// Get current user
let currentUser = localStorage.getItem("currentUser");

// If not logged in → redirect
if (!currentUser) {
  window.location.href = "index.html";
}

// Show username
document.getElementById("username").innerText =
  "Logged in as: " + currentUser;

// Logout function
function logout() {
  localStorage.removeItem("currentUser");
  alert("Logged out successfully 👋");

  window.location.href = "index.html";
}