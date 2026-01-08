const btn = document.getElementById("greetBtn");
const box = document.getElementById("greetingBox");

btn.addEventListener("click", function () {

    const hour = new Date().getHours();
    let greeting;

    if (hour >= 5 && hour < 12) {
        greeting = "Good Morning ☀️";
    } 
    else if (hour >= 12 && hour < 17) {
        greeting = "Good Afternoon 🌤️";
    } 
    else if (hour >= 17 && hour < 21) {
        greeting = "Good Evening 🌆";
    } 
    else {
        greeting = "Good Night 🌙";
    }

    box.textContent = greeting;
    box.classList.remove("hidden");
});
