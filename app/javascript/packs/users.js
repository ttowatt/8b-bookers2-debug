import Chart from 'chart.js/auto';

document.addEventListener("DOMContentLoaded", () => {
  const ctx = document.getElementById('postsChart');
  if (!ctx) return;

  const postsData = JSON.parse(ctx.dataset.posts);

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ["6日前", "5日前", "4日前", "3日前", "2日前", "1日前", "今日"],
      datasets: [{
        label: '投稿した本の数',
        data: postsData,
        borderColor: 'blue',
        backgroundColor: 'transparent',
        tension: 0.3
      }]
    },
    options: {
      responsive: true,
      plugins: {
        title: {
          display: true,
          text: '7日間の投稿数の比較',
          font: {
            size: 18
          },
          padding: {
            top: 10,
            bottom: 30
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          min: 0,
          max: 10,
          ticks: {
            stepSize: 1,
            callback: function(value) {
              return value;
            }
          }
        }
      }
    }
  });
});
