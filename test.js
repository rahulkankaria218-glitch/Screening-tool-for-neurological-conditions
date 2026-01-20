let timeLeft = 10; 

const timer = document.getElementById("timer");
const nextBtn = document.getElementById("nextBtn");


const countdown = setInterval(() => {
  timeLeft--;

  timer.innerText = "Time Left: " + timeLeft + "s";

  
  if (timeLeft <= 0) {
    clearInterval(countdown);

    timer.innerText = "Test Completed";

    
    nextBtn.disabled = false;

    
    nextBtn.style.backgroundColor = "green";
  }
}, 1000);
