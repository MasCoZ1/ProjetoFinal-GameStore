import { Component, AfterViewInit } from '@angular/core';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements AfterViewInit {

  myChart: any;
  estoque1: number = 100; // 🔹 Variável do estoque que será exibida no HTML

  ngAfterViewInit(): void {
    const canvas = document.getElementById('deviceChart') as HTMLCanvasElement;
    const ctx = canvas.getContext('2d');

    const data = {
      labels: ['Gasto', 'Lucro'],
      datasets: [{
        data: [27, 48],
        backgroundColor: ['#a31212', '#0c9924'],
        borderWidth: 0,
        hoverOffset: 10
      }]
    };

    const config = {
      type: 'doughnut' as const,
      data: data,
      options: {
        cutout: '70%',
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (context: any) => `${context.label}: ${context.formattedValue}%`
            }
          }
        }
      }
    };

    this.myChart = new Chart(ctx!, config);

    this.updateChart(this.estoque1, 48, 27); // Usa a variável estoque1
  }

  updateChart(estoque: number, lucro: number, gasto: number): void {
    const total = lucro + gasto;
    const toPercent = (val: number) => ((val / total) * 100).toFixed(0);

    this.myChart.data.datasets[0].data = [gasto, lucro];
    this.myChart.update();

    const center = document.getElementById('centerText');
    if (center) center.innerHTML = `${toPercent(lucro)}%<br><span>Total</span>`;

    const lucroVal = document.getElementById('lucroVal');
    const gastoVal = document.getElementById('gastoVal');
    if (lucroVal) lucroVal.textContent = `${toPercent(lucro)}%`;
    if (gastoVal) gastoVal.textContent = `${toPercent(gasto)}%`;

    const estoqueCard = document.getElementById('estoque1');
    if (estoqueCard) {
      estoqueCard.classList.remove('green', 'yellow', 'red');
      if (estoque >= 90) {
        estoqueCard.classList.add('green');
      } else if (estoque >= 50) {
        estoqueCard.classList.add('yellow');
      } else {
        estoqueCard.classList.add('red');
      }
    }
  }
}
