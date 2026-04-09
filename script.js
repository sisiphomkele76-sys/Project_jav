let dailyRate =400;// gross salary per day
let daysWorked = 20;// number of days worked

function calculateSalary(dailyRate, daysWorked) {
    return dailyRate * daysWorked;
}

document.getElementById('onSubmit').addEventListener('click', function() {
    dailyRate = parseFloat(document.getElementById("dailyRate").value);
    daysWorked = parseInt(document.getElementById("daysWorked").value);
    let grossSalary= dailyRate * daysWorked;
    alert("Daily Rate: " + dailyRate + ", Days Worked: " + daysWorked + ", Gross Salary: " + grossSalary.toFixed(2));
});