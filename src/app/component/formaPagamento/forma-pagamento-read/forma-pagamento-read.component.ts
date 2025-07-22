import { Component, Input, OnInit } from '@angular/core';
import { FormaPagamento } from '../formaPagamento.model';
import { formaPagamentoService } from '../formaPagamento.service'; // Corrigido para usar PascalCase

@Component({
  selector: 'app-forma-pagamento-read', // Alterado para seguir a convenção
  templateUrl: './forma-pagamento-read.component.html', // Corrigido para usar caminho relativo
  styleUrls: ['./forma-pagamento-read.component.css']
})
export class FormaPagamentoReadComponent implements OnInit { // Implementa OnInit

  @Input() formaPagamento: FormaPagamento[] = []; // Mantido como array
  displayedColumns = ['fpgId', 'fpgTipo', 'fpgDescricao', 'fpgPermiteParcelamento', 'fpgNumMaxParcelas', 'fpgTaxaAdicional', 'actions'];

  constructor(private formaPagamentoService: formaPagamentoService) { } // Corrigido para usar PascalCase

  ngOnInit(): void {
    this.formaPagamentoService.read().subscribe(formaPagamentos => {
      this.formaPagamento = formaPagamentos;
      console.log(formaPagamentos);
    });
  }
}
