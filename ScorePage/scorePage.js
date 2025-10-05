const score = localStorage.getItem("currentScore") || 0;
  const answers = JSON.parse(localStorage.getItem("quizAnswers")) || [];


  function escapeHTML(str) {
    if (typeof str !== "string") return str;
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  
  const scoreDisplay = document.getElementById("scoreDisplay");
  scoreDisplay.innerHTML = `<h2>Score: ${score} / ${answers.length}</h2>`;


  const breakdown = document.getElementById("breakdown");
  answers.forEach((a, index) => {
    const div = document.createElement('div');
    div.classList.add('question-result');

    const qText = document.createElement('p');
    qText.innerHTML = `<strong>Q${index + 1}:</strong> ${escapeHTML(a.question)}`;
    div.appendChild(qText);

    const userAns = document.createElement('p');
    userAns.innerHTML = `<strong>Your Answer:</strong> ${a.answer ? escapeHTML(a.answer) : "Not Answered"}`;
    userAns.style.color = (a.answer === a.correct) ? 'lightgreen' : 'red';
    div.appendChild(userAns);

    const correctAns = document.createElement('p');
    correctAns.innerHTML = `<strong>Correct Answer:</strong> ${escapeHTML(a.correct)}`;
    div.appendChild(correctAns);

    breakdown.appendChild(div);
  });