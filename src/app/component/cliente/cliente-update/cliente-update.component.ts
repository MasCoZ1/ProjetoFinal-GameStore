import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ClienteService } from '../cliente.service';
import { Cliente } from '../cliente.model';


@Component({
  selector: 'app-cliente-update',
  templateUrl: './cliente-update.component.html',
  styleUrls: ['./cliente-update.component.css']
})
export class ClienteUpdateComponent implements OnInit {
  cliente!: Cliente;

  constructor(private clientService: ClienteService,
              private router: Router,
              private route: ActivatedRoute) { }
              
  ngOnInit(): void {
    const cliId = this.route.snapshot.paramMap.get('cliId');
    this.clientService.readById(cliId!).subscribe((cliente: Cliente) => {
      this.cliente = cliente;
    });
  }

  updateClient(): void {
    this.clientService.update(this.cliente).subscribe(() => {
      this.clientService.showMessage('Cliente atualizado com sucesso!');
      this.router.navigate(['/clientes']);
    });
  }

  cancel(): void {
    this.router.navigate(['/clientes']);
  }
}
