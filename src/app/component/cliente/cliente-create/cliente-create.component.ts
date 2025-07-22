import { Component, OnInit } from '@angular/core';
import { Cliente } from '../cliente.model';
import { Router } from '@angular/router';
import { ClienteService } from '../cliente.service';

@Component({
  selector: 'app-cliente-create',
  templateUrl: './cliente-create.component.html',
  styleUrls: ['./cliente-create.component.css']
})
export class ClienteCreateComponent implements OnInit{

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

  constructor(private ClienteService: ClienteService,
               private router: Router){}

  ngOnInit(): void {
    
  }

  createCliente(): void{
    this.ClienteService.create(this.cliente).subscribe(() => {
      this.ClienteService.showMessage('Cliente criado com sucesso!');
      this.router.navigate(['/clientes']);
    });
  }

  cancel(): void{
    this.router.navigate(['/clientes']);
  }

}
