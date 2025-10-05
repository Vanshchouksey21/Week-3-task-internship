
const quizzes = {
  HTML: [
    { q: "What does HTML stand for?", options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language", "None"], a: "Hyper Text Markup Language" },
    { q: "How do you create a hyperlink in HTML?", options: ["<a href='url'>Link</a>", "<link>", "<url>", "<hyperlink>"], a: "<a href='url'>Link</a>" },
    { q: "Purpose of <head> tag?", options: ["Contains metadata", "Body content", "Footer info", "Navigation"], a: "Contains metadata" },
    { q: "<div> element represents?", options: ["Division of page", "Image", "Link", "Script"], a: "Division of page" },
    { q: "How to insert an image?", options: ["<img src='url'>", "<image src='url'>", "<picture>", "<src>"], a: "<img src='url'>" },
    { q: "Difference between <ul> and <ol>?", options: ["ul=unordered, ol=ordered", "ul=ordered, ol=unordered", "Both same", "None"], a: "ul=unordered, ol=ordered" },
    { q: "What is semantic HTML?", options: ["Meaningful tags", "Decorative tags", "CSS tags", "JavaScript tags"], a: "Meaningful tags" }
  ],
  CSS: [
    { q: "What does CSS stand for?", options: ["Cascading Style Sheets", "Colorful Style Sheets", "Creative Style System", "Computer Style Sheet"], a: "Cascading Style Sheets" },
    { q: "Difference between relative and absolute positioning?", options: ["Relative=offset from normal, Absolute=from parent", "Both same", "Relative=fixed, Absolute=scroll", "None"], a: "Relative=offset from normal, Absolute=from parent" },
    { q: "How to center a div horizontally?", options: ["margin:0 auto;", "text-align:center", "position:center", "display:center"], a: "margin:0 auto;" },
    { q: "Explain flexbox in CSS?", options: ["Aligns items easily", "Changes color", "Adds animation", "None"], a: "Aligns items easily" },
    { q: "Difference between id and class selectors?", options: ["id=#, class=.", "id=., class=#", "Both same", "None"], a: "id=#, class=." },
    { q: "What is z-index?", options: ["Stacking order of elements", "Font size", "Margin property", "Opacity"], a: "Stacking order of elements" },
    { q: "What is pseudo-class?", options: [":hover, :nth-child etc", "CSS class name", "JS function", "HTML tag"], a: ":hover, :nth-child etc" }
  ],
  JavaScript: [
    { q: "What is JavaScript?", options: ["Programming language", "Markup language", "Styling language", "Database"], a: "Programming language" },
    { q: "Difference between let, const, var?", options: ["Variable declaration rules", "All same", "Data types", "Functions"], a: "Variable declaration rules" },
    { q: "What is a closure?", options: ["Function with lexical scope", "Variable", "Array", "Object"], a: "Function with lexical scope" },
    { q: "Explain hoisting.", options: ["Function/variable moves to top", "CSS effect", "HTML effect", "JS animation"], a: "Function/variable moves to top" },
    { q: "What are arrow functions?", options: ["=> function shorthand", "Normal functions", "CSS syntax", "HTML tags"], a: "=> function shorthand" },
    { q: "Difference between == and ===?", options: ["== checks value, === value+type", "Both same", "== type, === value", "None"], a: "== checks value, === value+type" },
    { q: "What is DOM?", options: ["Document Object Model", "Database Object Model", "CSS Object Model", "None"], a: "Document Object Model" }
  ]
};


const subject = localStorage.getItem("selectedSubject") || "HTML";
document.getElementById("quizTitle").innerText = `${subject} Quiz`;

const form = document.getElementById('quizForm');
let questions = quizzes[subject];


function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}
shuffleArray(questions);
questions = questions.slice(0, 5);


questions.forEach((q, i) => {
  const div = document.createElement('div');
  div.classList.add('question');

  const h3 = document.createElement('h3');
  h3.innerText = `${i + 1}. ${q.q}`;
  div.appendChild(h3);

  const optionsDiv = document.createElement('div');
  optionsDiv.classList.add('options');

  q.options.forEach(opt => {
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = "radio";
    input.name = `q${i}`;
    input.value = opt.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    label.appendChild(input);
    label.appendChild(document.createTextNode(" " + opt));
    optionsDiv.appendChild(label);
  });

  div.appendChild(optionsDiv);
  form.appendChild(div);
});


const resetBtn = document.createElement('button');
resetBtn.type = "button";
resetBtn.innerText = "Reset Answers";
resetBtn.style.marginRight = "20px";
resetBtn.addEventListener('click', () => {
  questions.forEach((_, i) => {
    const radios = document.getElementsByName(`q${i}`);
    radios.forEach(r => r.checked = false);
  });
});
form.appendChild(resetBtn);


const submitBtn = document.createElement('button');
submitBtn.type = "button";
submitBtn.innerText = "Submit Quiz";
form.appendChild(submitBtn);


let currentScore = 0;

submitBtn.addEventListener('click', () => {
  const answers = [];
  let allAnswered = true;

  questions.forEach((q, i) => {
    const radios = document.getElementsByName(`q${i}`);
    let selected = null;
    radios.forEach(r => {
      if (r.checked) {
        selected = r.value.replace(/&lt;/g, "<").replace(/&gt;/g, ">");
      }
    });
    if (!selected) allAnswered = false;
    answers.push({ question: q.q, answer: selected, correct: q.a });
  });

  if (!allAnswered) {
    alert("Please answer all questions before submitting!");
    return; 
  }

  currentScore = answers.filter(a => a.answer === a.correct).length;


  localStorage.setItem("quizAnswers", JSON.stringify(answers));
  localStorage.setItem("currentScore", currentScore);

  const username = localStorage.getItem("username") || "Guest";

  let allScores = JSON.parse(localStorage.getItem("allUserScores")) || {};
  if (!allScores[username]) allScores[username] = {};
  allScores[username][subject] = currentScore;
  localStorage.setItem("allUserScores", JSON.stringify(allScores));

  window.location.href = "../../Scorepage/Scorepage.html";
});
