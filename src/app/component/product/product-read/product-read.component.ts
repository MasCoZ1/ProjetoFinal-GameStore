import { Component, ViewChild } from '@angular/core';
import { ProductService } from '../product.service';
import { Product } from '../product.model';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';

@Component({
  selector: 'app-product-read',
  templateUrl: './product-read.component.html',
  styleUrls: ['./product-read.component.css']
})
export class ProductReadComponent {

  displayedColumns = [
    'proNome', 'proPrecoCusto', 'proPrecoVenda', 'proQuantidadeEstoque',
    'proCategoria', 'proUnidadeMedida', 'proCodigoBarras',
    'proMarca', 'proAtivo', 'forId', 'actions'
  ];
  
  dataSource = new MatTableDataSource<Product>();
  searchTerm = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.productService.read().subscribe(products => {
      this.dataSource.data = products;

      // Define os campos que serão pesquisados
      this.dataSource.filterPredicate = (data: Product, filter: string) => {
        const term = filter.trim().toLowerCase();
        return (
          (data.proNome || '').toLowerCase().includes(term) ||
          (data.proCategoria || '').toLowerCase().includes(term) ||
          (data.proMarca || '').toLowerCase().includes(term) ||
          (data.proCodigoBarras || '').toLowerCase().includes(term)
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
