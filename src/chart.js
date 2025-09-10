 
  const ctx = document.getElementById('myChart');

  new Chart(ctx, {
    type: 'line', // 👈 line chart
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'], // X-axis
      datasets: [{
        label: 'Users Growth',
        data: [10, 20, 35, 50, 65, 80, 100], // Y-axis values
        fill: true, // 👈 fill area under the line
        borderColor: 'rgba(54, 162, 235, 1)',
        backgroundColor: 'rgba(54, 162, 235, 0.2)', // area fill color
        tension: 0.4, // 👈 curve smoothness (0 = straight, 1 = very curved)
        borderWidth: 2,
        pointBackgroundColor: 'white',
        pointBorderColor: 'rgba(54, 162, 235, 1)',
        pointRadius: 5, // 👈 bigger points
        pointHoverRadius: 7 // 👈 hover effect
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: 'top',
        },
        title: {
          display: true,
          text: 'Monthly Users Growth'
        }
      },
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
 