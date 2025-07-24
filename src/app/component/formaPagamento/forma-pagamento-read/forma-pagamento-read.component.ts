import { Component, OnInit } from '@angular/core';
import { FormaPagamento } from '../formaPagamento.model';
import { formaPagamentoService } from '../formaPagamento.service';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-forma-pagamento-read',
  templateUrl: './forma-pagamento-read.component.html',
  styleUrls: ['./forma-pagamento-read.component.css']
})
export class FormaPagamentoReadComponent implements OnInit {

  dataSource = new MatTableDataSource<FormaPagamento>();
  displayedColumns = ['fpgId', 'fpgTipo', 'fpgDescricao', 'fpgPermiteParcelamento', 'fpgNumMaxParcelas', 'fpgTaxaAdicional', 'actions'];

  constructor(private formaPagamentoService: formaPagamentoService) { }

  ngOnInit(): void {
    this.formaPagamentoService.read().subscribe(formaPagamentos => {
      this.dataSource.data = formaPagamentos;
      console.log(formaPagamentos);
    });
  }
}
