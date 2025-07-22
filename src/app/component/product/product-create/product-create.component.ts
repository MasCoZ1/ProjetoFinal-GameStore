// product-create.component.ts
import { Component, OnInit } from '@angular/core';
import { Product } from '../product.model';
import { ProductService } from '../product.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-create',
  templateUrl: './product-create.component.html',
  styleUrls: ['./product-create.component.css']
})
export class ProductCreateComponent implements OnInit {
  product: Product = {
    proNome: '',
    proDescricao: '',
    proPrecoCusto: null,
    proPrecoVenda: null,
    proQuantidadeEstoque: null,
    proCategoria: '',
    proCodigoBarras: '',
    proMarca: '',
    proUnidadeMedida: '',
    proAtivo: true,
    proDataCadastro: '',
    proDataAtualizacao: '',
    proImagem: '' // Inicializa o campo da imagem
  };

  constructor(private productService: ProductService, private router: Router) {}

  ngOnInit(): void {}

  createProduct(): void {
    this.productService.create(this.product).subscribe(() => {
      this.productService.showMessage('Produto criado!');
      this.router.navigate(['/products']);
    });
  }

  
  cancel(): void {
    this.router.navigate(['/products']);
  }

  // Método para lidar com o upload da imagem
  onFileSelected(event: any): void {
    const file: File = event.target.files[0];
    this.convertToBase64(file);
  }

  convertToBase64(file: File) {
    const reader = new FileReader();
    reader.onload = () => {
      this.product.proImagem = reader.result as string;
    };
    reader.onerror = (error) => {
      console.log('Error: ', error);
    };
    reader.readAsDataURL(file);
  }
}
