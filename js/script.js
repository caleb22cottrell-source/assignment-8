console.log("script.js connected!");

document.addEventListener("DOMContentLoaded", () => {
  const questions = document.querySelectorAll(".question-block");
  const resultContainer = document.getElementById("result-container");
  const resultText = document.getElementById("result-text");
  const userAnswers = {};

 
  // Map answers to NBA players
  const answerMap = { 
    A: "LeBron James", 
    B: "Stephen Curry", 
    C: "Kevin Durant", 
    D: "Giannis Antetokounmpo" 
  };

  // Add click event to each button
  questions.forEach((block, index) => {
    const buttons = block.querySelectorAll(".answer-btn");
    buttons.forEach(button => {
      button.addEventListener("click", () => {
        // Highlight selection
        buttons.forEach(btn => btn.classList.remove("selected"));
        button.classList.add("selected");

        // Store answer
        userAnswers[index] = button.dataset.answer;

        // Hide current question
        block.classList.add("hidden");

        // Show next question or result
        if (index + 1 < questions.length) {
          questions[index + 1].classList.remove("hidden");
        } else {
          // Calculate result
          const counts = {};
          Object.values(userAnswers).forEach(ans => {
            const player = answerMap[ans];
            counts[player] = (counts[player] || 0) + 1;
          });

          // Find player with highest count
          let maxCount = 0;
          let finalPlayer = "";
          for (let player in counts) {
            if (counts[player] > maxCount) {
              maxCount = counts[player];
              finalPlayer = player;
            }
          }

          // Show result
          resultText.textContent = `You are most like ${finalPlayer}!`;
          resultContainer.style.display = "block";
        }
      });
    });
  });
});