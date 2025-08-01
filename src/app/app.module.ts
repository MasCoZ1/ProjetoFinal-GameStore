import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';  // <-- Adicione ReactiveFormsModule aqui

// Routing
import { AppRoutingModule } from './app-routing.module';

// Angular Material Modules
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';

// Root
import { AppComponent } from './app.component';

// Template Components
import { HeaderComponent } from './component/template/header/header.component'; 
import { NavComponent } from './component/template/nav/nav.component';
import { FooterComponent } from './component/template/footer/footer.component';

// View Components
import { HomeComponent } from './views/home/home.component';
import { ProductCrudComponent } from './views/product-crud/product-crud.component';
import { ClienteCrudComponent } from './views/cliente-crud/cliente-crud.component';
import { FornecedorCrudComponent } from './views/fornecedor-crud/fornecedor-crud.component';
import { FormaPagamentoCrudComponent } from './views/forma-pagamento-crud/forma-pagamento-crud.component';
import { ContatoCrudComponent } from './views/contato-crud/contato-crud.component';

// Produto Components
import { ProductReadComponent } from './component/product/product-read/product-read.component';
import { ProductCreateComponent } from './component/product/product-create/product-create.component';
import { ProductUpdateComponent } from './component/product/product-update/product-update.component';
import { ProductDeleteComponent } from './component/product/product-delete/product-delete.component';

// Cliente Components
import { ClienteReadComponent } from './component/cliente/cliente-read/cliente-read.component';
import { ClienteCreateComponent } from './component/cliente/cliente-create/cliente-create.component';
import { ClienteUpdateComponent } from './component/cliente/cliente-update/cliente-update.component';
import { ClienteDeleteComponent } from './component/cliente/cliente-delete/cliente-delete.component';

// Fornecedor Components
import { FornecedorReadComponent } from './component/fornecedor/fornecedor-read/fornecedor-read.component';
import { FornecedorCreateComponent } from './component/fornecedor/fornecedor-create/fornecedor-create.component';
import { FornecedorUpdateComponent } from './component/fornecedor/fornecedor-update/fornecedor-update.component';
import { FornecedorDeleteComponent } from './component/fornecedor/fornecedor-delete/fornecedor-delete.component';

// FormaPagamento Components
import { FormaPagamentoReadComponent } from './component/formaPagamento/forma-pagamento-read/forma-pagamento-read.component';
import { FormaPagamentoCreateComponent } from './component/formaPagamento/forma-pagamento-create/forma-pagamento-create.component';
import { FormaPagamentoUpdateComponent } from './component/formaPagamento/forma-pagamento-update/forma-pagamento-update.component';
import { FormaPagamentoDeleteComponent } from './component/formaPagamento/forma-pagamento-delete/forma-pagamento-delete.component';

// Venda Components
import { VendaCreateComponent } from './component/venda/venda-create/venda-create.component';
import { VendaReadComponent } from './component/venda/venda-read/venda-read.component';
import { VendaCrudComponent } from './views/venda-crud/venda-crud.component'; 

// Contato Components
import { ContatoReadComponent } from './component/contato/contato-read/contato-read.component';
import { ContatoCreateComponent } from './component/contato/contato-create/contato-create.component';
import { ContatoUpdateComponent } from './component/contato/contato-update/contato-update.component';
import { ContatoDeleteComponent } from './component/contato/contato-delete/contato-delete.component';
import { VendaUpdateComponent } from './component/venda/venda-update/venda-update.component';
import { VendaDeleteComponent } from './component/venda/venda-delete/venda-delete.component';

@NgModule({
  declarations: [
    AppComponent,

    // Template
    HeaderComponent,
    NavComponent,
    FooterComponent,

    // Views
    HomeComponent,
    ProductCrudComponent,
    ClienteCrudComponent,
    FornecedorCrudComponent,
    FormaPagamentoCrudComponent,
    ContatoCrudComponent,

    // Venda
    VendaCrudComponent,
    VendaReadComponent,
    VendaCreateComponent,

    // Produto
    ProductReadComponent,
    ProductCreateComponent,
    ProductUpdateComponent,
    ProductDeleteComponent,

    // Cliente
    ClienteReadComponent,
    ClienteCreateComponent,
    ClienteUpdateComponent,
    ClienteDeleteComponent,

    // Fornecedor
    FornecedorReadComponent,
    FornecedorCreateComponent,
    FornecedorUpdateComponent,
    FornecedorDeleteComponent,

    // Forma de Pagamento
    FormaPagamentoReadComponent,
    FormaPagamentoCreateComponent,
    FormaPagamentoUpdateComponent,
    FormaPagamentoDeleteComponent,

    // Contato
    ContatoReadComponent,
    ContatoCreateComponent,
    ContatoUpdateComponent,
    ContatoDeleteComponent,
    VendaUpdateComponent,
    VendaDeleteComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,   // <-- Adicionado aqui

    // Angular Material
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatCardModule,
    MatSnackBarModule,
    MatFormFieldModule,
    MatInputModule,
    MatTableModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatIconModule,
    MatPaginatorModule,
    MatButtonModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
