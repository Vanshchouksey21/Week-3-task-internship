 const allScores = JSON.parse(localStorage.getItem("allUserScores")) || {};
  const tbody = document.querySelector("#scoresTable tbody");

  if(Object.keys(allScores).length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 3;
    cell.textContent = "No quiz attempts found yet!";
    row.appendChild(cell);
    tbody.appendChild(row);
  } else {
    for (const user in allScores) {
      for (const subject in allScores[user]) {
        const score = allScores[user][subject];
        const tr = document.createElement("tr");
        tr.innerHTML = `<td>${user}</td><td>${subject}</td><td>${score}</td>`;
        tbody.appendChild(tr);
      }
    }
  }
