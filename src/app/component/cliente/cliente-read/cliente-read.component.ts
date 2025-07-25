import { Component, Input, ViewChild} from '@angular/core';
import { Cliente } from '../cliente.model';
import { ClienteService } from '../cliente.service';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';


@Component({
  selector: 'app-cliente-read',
  templateUrl: './cliente-read.component.html',
  styleUrls: ['./cliente-read.component.css']
})

export class ClienteReadComponent {

  displayedColumns = [
    'cliId', 'cliNome', 'cliCpf',
    'conEmail', 'conTelefoneComercial',
    'endCidade', 'endEstado', 'actions'
  ];

  dataSource = new MatTableDataSource<Cliente>();
  searchTerm = '';


@ViewChild(MatPaginator) paginator!: MatPaginator;
@ViewChild(MatSort) sort!: MatSort;
  constructor(private clienteService: ClienteService) {}
  

  ngOnInit(): void {
    this.clienteService.read().subscribe(clientes => {
      this.dataSource.data = clientes;

      // Define os campos que serão pesquisados
      this.dataSource.filterPredicate = (data: Cliente, filter: string) => {
        const term = filter.trim().toLowerCase();
        return (
          (data.cliNome || '').toLowerCase().includes(term) ||
          (data.cliCpf || '').toLowerCase().includes(term) ||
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

  clearFilter(input: HTMLInputElement): void{
    input.value = '';
    this.applyFilter('');
  }

}
