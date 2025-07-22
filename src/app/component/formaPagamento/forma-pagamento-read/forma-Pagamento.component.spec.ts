import { Component, Input } from '@angular/core';
import { formaPagamentoService } from '../formaPagamento.service';
import { FormaPagamento } from '../formaPagamento.model';

@Component({
  selector: 'app-formaPagamento-read',
  templateUrl: './forma-pagamento-read.component.html',
  styleUrls: ['./forma-pagamento-read.component.css']
})
export class formaPagamentoReadComponent {

  @Input() formaPagamento: FormaPagamento[] = [];
  displayedColumns = ['fpgId', 'fpgTipo', 'fpgDescricao', 'fpgPermiteParcelamento', 'fpgNumMaxParcelas', 'fpgTaxaAdicional', 'actions'];

  constructor(private formaPagamentoService: formaPagamentoService) { }
  
  ngOnInit(): void {
    this.formaPagamentoService.read().subscribe(formaPagamentos => {
      this.formaPagamento = formaPagamentos;
      console.log(formaPagamentos);
    });
  }
  
}
