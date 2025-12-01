const resultE1 = document.getElementById("result");
const buttonsE1 = document.querySelectorAll(".calculator button");
const historyList = document.getElementById("history-list");
const clearHistoryBtn = document.getElementById("clear-history");

let result = "";

window.onload = () => {
  let savedHistory = JSON.parse(localStorage.getItem("calcHistory")) || [];
  savedHistory.forEach(item => addHistoryItem(item));
};

buttonsE1.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "C") {
      result = "";
      resultE1.value = result;
    } 
    else if (value === "=") {
      try {
        const calculation = result + " = " + eval(result);
        result = eval(result).toString();
        resultE1.value = result;
        saveHistory(calculation);
      } catch {
        resultE1.value = "Error";
      }
    } 
    else {
      result += value;
      resultE1.value = result;
    }
  });
});

clearHistoryBtn.addEventListener("click", () => {
  historyList.innerHTML = "";
  localStorage.removeItem("calcHistory");
});


function addHistoryItem(text) {
  const li = document.createElement("li");
  li.textContent = text;
  li.classList.add("fade-in");

  li.addEventListener("click", () => {
    const lastValue = text.split("=")[1].trim();
    result = lastValue;
    resultE1.value = result;
  });

  historyList.appendChild(li);
}

function saveHistory(calc) {
  addHistoryItem(calc);

  let saved = JSON.parse(localStorage.getItem("calcHistory")) || [];
  saved.push(calc);
  localStorage.setItem("calcHistory", JSON.stringify(saved));
}