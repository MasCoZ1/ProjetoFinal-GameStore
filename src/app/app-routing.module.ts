import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Home
import { HomeComponent } from './views/home/home.component';

// Venda

import { VendaCrudComponent } from './views/venda-crud/venda-crud.component';
import { VendaCreateComponent } from './component/venda/venda-create/venda-create.component';

// Cliente
import { ClienteCrudComponent } from './views/cliente-crud/cliente-crud.component';
import { ClienteCreateComponent } from './component/cliente/cliente-create/cliente-create.component';
import { ClienteUpdateComponent } from './component/cliente/cliente-update/cliente-update.component';
import { ClienteDeleteComponent } from './component/cliente/cliente-delete/cliente-delete.component';

// Contato
import { ContatoCrudComponent } from './views/contato-crud/contato-crud.component';
import { ContatoCreateComponent } from './component/contato/contato-create/contato-create.component';
import { ContatoUpdateComponent } from './component/contato/contato-update/contato-update.component';
import { ContatoDeleteComponent } from './component/contato/contato-delete/contato-delete.component';

// Fornecedor
import { FornecedorCrudComponent } from './views/fornecedor-crud/fornecedor-crud.component';
import { FornecedorCreateComponent } from './component/fornecedor/fornecedor-create/fornecedor-create.component';
import { FornecedorUpdateComponent } from './component/fornecedor/fornecedor-update/fornecedor-update.component';
import { FornecedorDeleteComponent } from './component/fornecedor/fornecedor-delete/fornecedor-delete.component';

// Forma de Pagamento
import { FormaPagamentoCrudComponent } from './views/forma-pagamento-crud/forma-pagamento-crud.component';
import { FormaPagamentoCreateComponent } from './component/formaPagamento/forma-pagamento-create/forma-pagamento-create.component';
import { FormaPagamentoUpdateComponent } from './component/formaPagamento/forma-pagamento-update/forma-pagamento-update.component';
import { FormaPagamentoDeleteComponent } from './component/formaPagamento/forma-pagamento-delete/forma-pagamento-delete.component';

// Produto
import { ProductCrudComponent } from './views/product-crud/product-crud.component';
import { ProductCreateComponent } from './component/product/product-create/product-create.component';
import { ProductUpdateComponent } from './component/product/product-update/product-update.component';
import { ProductDeleteComponent } from './component/product/product-delete/product-delete.component';

const routes: Routes = [
  // Home
  { path: '', component: HomeComponent },

  // Venda

  { path: 'vendas', component: VendaCrudComponent },
  { path: 'vendas/create', component: VendaCreateComponent },
 

  // Cliente
  { path: 'clientes', component: ClienteCrudComponent },
  { path: 'clientes/create', component: ClienteCreateComponent },
  { path: 'clientes/update/:cliId', component: ClienteUpdateComponent },
  { path: 'clientes/delete/:cliId', component: ClienteDeleteComponent },


  // Contato
  { path: 'contato', component: ContatoCrudComponent },
  { path: 'contato/create', component: ContatoCreateComponent },
  { path: 'contato/update/:conId', component: ContatoUpdateComponent },
  { path: 'contato/delete/:conId', component: ContatoDeleteComponent },

  // Fornecedor
  { path: 'fornecedor', component: FornecedorCrudComponent },
  { path: 'fornecedor/create', component: FornecedorCreateComponent },
  { path: 'fornecedor/update/:forId', component: FornecedorUpdateComponent },
  { path: 'fornecedor/delete/:forId', component: FornecedorDeleteComponent },

  // Forma de Pagamento
  { path: 'formaPagamento', component: FormaPagamentoCrudComponent },
  { path: 'formaPagamento/create', component: FormaPagamentoCreateComponent },
  { path: 'formaPagamento/update/:fpgId', component: FormaPagamentoUpdateComponent },
  { path: 'formaPagamento/delete/:fpgId', component: FormaPagamentoDeleteComponent },

  // Produto
  { path: 'products', component: ProductCrudComponent },
  { path: 'products/create', component: ProductCreateComponent },
  { path: 'products/update/:proId', component: ProductUpdateComponent },
  { path: 'products/delete/:proId', component: ProductDeleteComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
