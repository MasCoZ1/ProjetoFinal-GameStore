import { Component, OnInit } from '@angular/core';
import { Cliente } from '../cliente.model';
import { ClienteService } from '../cliente.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-cliente-delete',
  templateUrl: './cliente-delete.component.html',
  styleUrls: ['./cliente-delete.component.css']
})
export class ClienteDeleteComponent implements OnInit {
  cliente!: Cliente;

  constructor(
    private clienteService: ClienteService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    
  }

  deleteCliente(): void {
    if (this.cliente.cliId) {
      this.clienteService.delete(this.cliente.cliId).subscribe(
        () => {
          this.router.navigate(['/clientes']);
        },
        error => {
          console.error('Erro ao excluir cliente:', error);
        }
      );
    }
  }

  cancel(): void {
    this.router.navigate(['/clientes']);
  }
}
