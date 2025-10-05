
let username = localStorage.getItem("username");


const usernameDisplay = document.getElementById("usernameDisplay");
if (username && usernameDisplay) {
    usernameDisplay.textContent = username;
} else {
    alert("Please enter your name first!");
    window.location.href = "../index.html";
}


function selectSubject(subject) {
    if (!username) {
        alert("Please enter your username first!");
        window.location.href = "../index.html";
        return;
    }
    
    localStorage.setItem("selectedSubject", subject);
    window.location.href = "../Quiz-Ques/Quizpage.html";
}
