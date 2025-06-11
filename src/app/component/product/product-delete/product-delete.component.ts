import { Component, OnInit } from '@angular/core';
import { Product } from '../product.model';
import { ProductService } from '../product.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-product-delete',
  templateUrl: './product-delete.component.html',
  styleUrls: ['./product-delete.component.css']
})
export class ProductDeleteComponent implements OnInit {
  product!: Product;

  constructor(
    private productService: ProductService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    const proId = this.route.snapshot.paramMap.get('proId');

    if (proId) {
      this.productService.readById(proId).subscribe(
        product => {
          this.product = product;
        },
        error => {
          console.error('Erro ao carregar o produto:', error);
          this.productService.showMessage('Erro ao carregar o produto.');
          this.router.navigate(['/products']);
        }
      );
    } else {
      this.productService.showMessage('ID do produto inválido.');
      this.router.navigate(['/products']);
    }
  }

  deleteProduct(): void {
    if (this.product && this.product.proId) {
      this.productService.delete(this.product.proId).subscribe(
        () => {
          this.productService.showMessage('Produto excluído com sucesso!');
          this.router.navigate(['/products']);
        },
        error => {
          console.error('Erro ao excluir o produto:', error);
          this.productService.showMessage('Erro ao excluir o produto.');
        }
      );
    } else {
      this.productService.showMessage('Produto inválido ou ID não definido.');
      this.router.navigate(['/products']);
    }
  }

  cancel(): void {
    this.router.navigate(['/products']);
  }
}
