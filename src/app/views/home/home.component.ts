import { Component, AfterViewInit } from '@angular/core';
import Chart from 'chart.js/auto';
import { ProductService } from 'src/app/component/product/product.service';
import { Cliente } from 'src/app/component/cliente/cliente.model';
import { Product } from 'src/app/component/product/product.model';
import { ClienteService } from 'src/app/component/cliente/cliente.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements AfterViewInit {

  // Dados do dashboard
  estoque1: number = 0;
  totalLucro: number = 0;
  totalGasto: number = 0;
  totalClientes: number = 0;
  produtos: Product[] = [];
  clientes: Cliente[] = [];

  // Gráfico
  myChart: any;

  constructor(
    private productService: ProductService,
    private clienteService: ClienteService,
  ) {}

  ngAfterViewInit(): void {
    this.initChart();
    this.loadProducts();
    this.loadClients();
  }

  loadProducts(): void {
    this.productService.read().subscribe((produtos) => {
      this.produtos = produtos;
      this.estoque1 = produtos.length;
      this.calculateFinancials();
      this.updateChart();
    });
  }

  loadClients(): void {
    this.clienteService.read().subscribe((clientes) => {
      this.clientes = clientes;
      this.totalClientes = clientes.length;
      this.updateChart();
    });
  }

  calculateFinancials(): void {
    this.totalLucro = this.produtos.reduce((acc, produto) =>
      acc + (produto.proPrecoVenda - produto.proPrecoCusto), 0);

    this.totalGasto = this.produtos.reduce((acc, produto) =>
      acc + produto.proPrecoCusto, 0);
  }

  initChart(): void {
    const canvas = document.getElementById('deviceChart') as HTMLCanvasElement;
    const ctx = canvas.getContext('2d');

    this.myChart = new Chart(ctx!, {
      type: 'doughnut',
      data: {
        labels: ['Gasto', 'Lucro'],
        datasets: [{
          data: [this.totalGasto, this.totalLucro],
          backgroundColor: ['#ff6b6b', '#51cf66'],
          borderWidth: 0
        }]
      },
      options: {
        cutout: '70%',
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: this.tooltipLabelCallback.bind(this)
            }
          }
        }
      }
    });
  }

  updateChart(): void {
    // Atualiza os dados do gráfico
    if (this.myChart) {
      this.myChart.data.datasets[0].data = [this.totalGasto, this.totalLucro];
      this.myChart.update();
    }

    // Atualiza o texto central do gráfico
    const centerText = document.getElementById('centerText');
    if (centerText) {
        centerText.innerHTML = `Lucro: ${this.formatarValor(this.totalLucro)}<br>Gasto: ${this.formatarValor(this.totalGasto)}`;
    }

    // Atualiza o status do estoque
    const estoqueCard = document.getElementById('estoque1');
    if (estoqueCard) {
      estoqueCard.classList.remove('green', 'yellow', 'red');

      if (this.estoque1 >= 50) {
        estoqueCard.classList.add('green');
      } else if (this.estoque1 >= 20) {
        estoqueCard.classList.add('yellow');
      } else {
        estoqueCard.classList.add('red');
      }
    }
  }

  // ✅ NOVA FUNÇÃO PARA FORMATAR VALORES
  formatarValor(valor: number): string {
    if (valor >= 1_000_000_000) {
      return (valor / 1_000_000_000).toFixed(1).replace(/\.0$/, '') + 'bi';
    } else if (valor >= 1_000_000) {
      return (valor / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'mi';
    } else if (valor >= 1_000) {
      return (valor / 1_000).toFixed(1).replace(/\.0$/, '') + 'mil';
    } else {
      return valor.toString();
    }
  }

  formatarLucro(totalLucro: number): string {
    if (totalLucro >= 1_000_000_000) {
      return (totalLucro / 1_000_000_000).toFixed(1).replace(/\.0$/, '') + 'bi';
    } else if (totalLucro >= 1_000_000) {
      return (totalLucro / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'mi';
    } else if (totalLucro >= 1_000) {
      return (totalLucro / 1_000).toFixed(1).replace(/\.0$/, '') + 'mil';
    } else {
      return this.totalLucro.toString();
    }
  }

  // ✅ FUNÇÃO USADA NO TOOLTIP DO GRÁFICO
  tooltipLabelCallback(context: any): string {
    const label = context.label || '';
    const value = context.raw as number;
    const formatted = this.formatarValor(value);
    return `${label}: R$ ${formatted}`;
  }
}

