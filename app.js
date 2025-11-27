function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const cpuCtx = document.getElementById("cpuChart");
const cpuChart = new Chart(cpuCtx, {
  type: "line",
  data: {
    labels: [],
    datasets: [{
      label: "CPU %",
      data: [],
      borderColor: "#1f4e79",
      tension: 0.3
    }]
  },
  options: { scales: { y: { min: 0, max: 100 } } }
});

const ramCtx = document.getElementById("ramChart");
const ramChart = new Chart(ramCtx, {
  type: "line",
  data: {
    labels: [],
    datasets: [{
      label: "RAM %",
      data: [],
      borderColor: "#d14b4b",
      tension: 0.3
    }]
  },
  options: { scales: { y: { min: 0, max: 100 } } }
});

const netCtx = document.getElementById("networkChart");
const networkChart = new Chart(netCtx, {
  type: "bar",
  data: {
    labels: ["In", "Out"],
    datasets: [{
      label: "Network KB/s",
      data: [0, 0],
      backgroundColor: ["#1f4e79", "#5fa8d3"]
    }]
  },
  options: { scales: { y: { beginAtZero: true } } }
});

setInterval(() => {
  cpuChart.data.labels.push("");
  cpuChart.data.datasets[0].data.push(rand(10, 95));
  if (cpuChart.data.labels.length > 20) {
    cpuChart.data.labels.shift();
    cpuChart.data.datasets[0].data.shift();
  }
  cpuChart.update();

  ramChart.data.labels.push("");
  ramChart.data.datasets[0].data.push(rand(20, 90));
  if (ramChart.data.labels.length > 20) {
    ramChart.data.labels.shift();
    ramChart.data.datasets[0].data.shift();
  }
  ramChart.update();

  document.getElementById("pingValue").textContent = rand(5, 120) + " ms";

  networkChart.data.datasets[0].data = [rand(10, 300), rand(5, 250)];
  networkChart.update();

  document.getElementById("diskFill").style.width = rand(10, 90) + "%";

}, 1000);
