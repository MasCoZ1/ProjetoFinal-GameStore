import { Component, Input } from '@angular/core';
import { FornecedorService } from '../fornecedor.service';
import { Fornecedor } from '../fornecedor.model';

@Component({
  selector: 'app-fornecedor-read',
  templateUrl: './fornecedor-read.component.html',
  styleUrls: ['./fornecedor-read.component.css']
})
export class FornecedorReadComponent {

  @Input() fornecedor: Fornecedor[] = [];
  displayedColumns = ['forId', 'forNomeFantasia', 'forCnpj', 'conEmail', 'conTelefoneComercial', 'endCidade', 'endEstado', 'actions'];

  constructor(private fornecedorService: FornecedorService) { }
  
  ngOnInit(): void {
    this.fornecedorService.read().subscribe(fornecedor => {
      this.fornecedor = fornecedor;
      console.log(fornecedor);
    });
  }

}
