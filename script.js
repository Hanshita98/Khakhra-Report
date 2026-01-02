let salesChart, stockChart;

function saveData() {
  const date = document.getElementById("date").value;
  const data = {
    sales: +document.getElementById("sales").value,
    expenses: +document.getElementById("expenses").value,
    oil_in: +document.getElementById("oil_in").value,
    oil_out: +document.getElementById("oil_out").value,
    marchu_in: +document.getElementById("marchu_in").value,
    marchu_out: +document.getElementById("marchu_out").value,
    hours: +document.getElementById("hours").value,
    machine: +document.getElementById("machine").value,
  };

  localStorage.setItem(date, JSON.stringify(data));
  alert("Data Saved!");
  displaySummary(date, data);
  showAutoCalculations(data);
  updateCharts();
}

function displaySummary(date, data) {
  document.getElementById("summary").innerHTML = `
    <b>Date:</b> ${date}<br>
    Sales: ₹${data.sales}, Expenses: ₹${data.expenses}<br>
    Oil: ${data.oil_in} L in, ${data.oil_out} L used<br>
    Marchu: ${data.marchu_in} kg in, ${data.marchu_out} kg used<br>
    Manpower: ${data.hours} hours, Machine: ${data.machine} mins
  `;
}

function showAutoCalculations(data) {
  const profit = data.sales - data.expenses;
  const oilBalance = data.oil_in - data.oil_out;
  const marchuBalance = data.marchu_in - data.marchu_out;
  const efficiency = data.hours > 0 ? (data.machine / data.hours).toFixed(2) : 0;

  document.getElementById("autoCalc").innerHTML = `
    <b>Profit/Loss:</b> ₹${profit} (${profit >= 0 ? 'Profit' : 'Loss'})<br>
    <b>Oil Balance:</b> ${oilBalance} L<br>
    <b>Marchu Balance:</b> ${marchuBalance} kg<br>
    <b>Efficiency:</b> ${efficiency} machine mins / hour
  `;
}

function updateCharts() {
  const labels = [];
  const salesData = [], expensesData = [];
  const oilUsed = [], marchuUsed = [];

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    const d = JSON.parse(localStorage.getItem(key));
    labels.push(key);
    salesData.push(d.sales);
    expensesData.push(d.expenses);
    oilUsed.push(d.oil_out);
    marchuUsed.push(d.marchu_out);
  }

  if (salesChart) salesChart.destroy();
  if (stockChart) stockChart.destroy();

  const salesCtx = document.getElementById('salesChart').getContext('2d');
  salesChart = new Chart(salesCtx, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        { label: 'Sales', data: salesData, backgroundColor: 'green' },
        { label: 'Expenses', data: expensesData, backgroundColor: 'red' }
      ]
    }
  });

  const stockCtx = document.getElementById('stockChart').getContext('2d');
  stockChart = new Chart(stockCtx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        { label: 'Oil Used (L)', data: oilUsed, borderColor: 'blue', fill: false },
        { label: 'Marchu Used (kg)', data: marchuUsed, borderColor: 'orange', fill: false }
      ]
    }
  });
}

updateCharts(); // Load charts on page load