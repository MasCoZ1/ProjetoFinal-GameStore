import { Component, Input, ViewChild } from '@angular/core';
import { FornecedorService } from '../fornecedor.service';
import { Fornecedor } from '../fornecedor.model';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-fornecedor-read',
  templateUrl: './fornecedor-read.component.html',
  styleUrls: ['./fornecedor-read.component.css']
})
export class FornecedorReadComponent {

  @Input() fornecedor: Fornecedor[] = [];
  displayedColumns = ['forId', 'forNomeFantasia', 'forCnpj', 'conEmail', 'conTelefoneComercial', 'endCidade', 'endEstado', 'actions'];
  
  dataSource = new MatTableDataSource<Fornecedor>();
  searchTerm = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private fornecedorService: FornecedorService) { }

  ngOnInit(): void {
    this.fornecedorService.read().subscribe(fornecedor => {
      this.fornecedor = fornecedor;
      this.dataSource.data = fornecedor;

      // Define os campos que serão pesquisados
      this.dataSource.filterPredicate = (data: Fornecedor, filter: string) => {
        const term = filter.trim().toLowerCase();
        return (
          (data.forNomeFantasia || '').toLowerCase().includes(term) ||
          (data.forCnpj || '').toLowerCase().includes(term) ||
          (data.endCidade || '').toLowerCase().includes(term) ||
          (data.conEmail || '').toLowerCase().includes(term) ||
          (data.conTelefoneComercial || '').toLowerCase().includes(term)
        );
      };

      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
  }

  applyFilter(value: string): void {
    this.searchTerm = value;
    this.dataSource.filter = value.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  clearFilter(input: HTMLInputElement): void {
    input.value = '';
    this.applyFilter('');
  }
}
