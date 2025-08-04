import { Component, OnInit } from '@angular/core';
import { Cliente } from '../cliente.model';
import { Router } from '@angular/router';
import { ClienteService } from '../cliente.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-cliente-create',
  templateUrl: './cliente-create.component.html',
  styleUrls: ['./cliente-create.component.css']
})
export class ClienteCreateComponent implements OnInit {

  cliente: Cliente = {
    cliNome: '',
    cliCpf: '',
    endCep: '',
    endCidade: '',
    endEstado: '',
    endNumero: '',  
    endRua: '',
    conCelular: '',
    conTelefoneComercial: '',
    conEmail: '',
  };

  constructor(private clienteService: ClienteService,
              private router: Router,
              private http: HttpClient) {}

  ngOnInit(): void {
    
  }

  createCliente(): void {
    this.clienteService.create(this.cliente).subscribe(() => {
      this.clienteService.showMessage('Cliente criado com sucesso!');
      this.router.navigate(['/clientes']);
    });
  }

  cancel(): void {
    this.router.navigate(['/clientes']);
  }

  findCEP(): void {
    const cep = this.cliente.endCep?.replace(/\D/g, '');

    if (cep && cep.length === 8) {
      this.http.get<any>(`https://viacep.com.br/ws/${cep}/json/`).subscribe({
        next: (data) => {
          if (!data.erro) {
            this.cliente.endRua = data.logradouro;
            this.cliente.endCidade = data.localidade;
            this.cliente.endEstado = data.uf;
          }
        },
        error: () => {
          console.error('Erro ao buscar o CEP');
        } 
      });
    }
  }
}
