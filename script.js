var budgetForm = document.getElementById("budgetForm");
var result = document.getElementById("result");

function calculateBudget(event) {
    event.preventDefault();

    if (!budgetForm.checkValidity()) {
        result.textContent = "Please enter a valid amount in every field.";
        budgetForm.reportValidity();
        return;
    }

    // Calculate in cents to avoid small decimal rounding errors.
    var income = Math.round(Number(document.getElementById("income").value) * 100);
    var needs = Math.round(Number(document.getElementById("needs").value) * 100);
    var wants = Math.round(Number(document.getElementById("wants").value) * 100);
    var total = needs + wants;
    var left = income - total;

    var summary = "Total expenses: $" + (total / 100).toFixed(2) + ". ";
    if (left < 0) {
        result.textContent = summary + "You are over budget by $" + (Math.abs(left) / 100).toFixed(2) + ".";
    } else if (left === 0) {
        result.textContent = summary + "Your budget is balanced. Money left: $0.00.";
    } else {
        result.textContent = summary + "Money left: $" + (left / 100).toFixed(2) + ".";
    }
}

function clearResult() {
    result.textContent = "Press Calculate to update your result.";
}

function showInputError() {
    result.textContent = "Complete every field with a number from 0 to 999,999,999.99, using no more than two decimal places.";
}

budgetForm.addEventListener("submit", calculateBudget);
budgetForm.addEventListener("input", clearResult);
document.getElementById("income").addEventListener("invalid", showInputError);
document.getElementById("needs").addEventListener("invalid", showInputError);
document.getElementById("wants").addEventListener("invalid", showInputError);
