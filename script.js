function welcomeUser(){
    let name = prompt("Enter your name:");
    alert("Welcome " + (name || "User") + "! Explore ISTE ADIT.");
}

function contactPrompt(){
    let msg = prompt("Enter your message:");
    if (msg && msg.trim()) {
        alert("Message received. Thank you!");
    } else {
        alert("Please type a message before sending.");
    }
}

function goToForm(event){
    window.location.href = "form.html?event=" + encodeURIComponent(event);
}

function scrollToTop(){
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.addEventListener('scroll', function() {
    let button = document.getElementById('backToTop');
    if (!button) return;
    if (window.scrollY > 200) {
        button.style.display = 'block';
    } else {
        button.style.display = 'none';
    }
});