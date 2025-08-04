import { Component, OnInit } from '@angular/core';
import { Venda } from '../venda.model';
import { VendaService } from '../venda.service';

@Component({
  selector: 'app-venda-read',
  templateUrl: './venda-read.component.html',
  styleUrls: ['./venda-read.component.css']
})
export class VendaReadComponent implements OnInit {
  vendas: Venda[] = [];
  displayedColumns: string[] = ['vendaId', 'cliId', 'vendaValorTotal', 'produtos'];

  constructor(private vendaService: VendaService) {}

  ngOnInit(): void {
    this.vendaService.read().subscribe(vendas => {
      this.vendas = vendas;
    });
  }
}
