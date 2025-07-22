import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ClienteService } from '../cliente.service';
import { Cliente } from '../cliente.model';


@Component({
  selector: 'app-cliente-delete',
  templateUrl: './cliente-delete.component.html',
  styleUrls: ['./cliente-delete.component.css']
})
export class ClienteDeleteComponent {

  cliente!: Cliente;

  constructor(
    private ClienteService: ClienteService,
    private router: Router,
    private route: ActivatedRoute) { }

    ngOnInit(): void {
      const cliId = this.route.snapshot.paramMap.get('cliId');
      this.ClienteService.readById(cliId!).subscribe(cliente => {
        this.cliente = cliente;
      });
    }

    deleteCliente(): void {
      this.ClienteService.delete(this.cliente.cliId!).subscribe(() => {
        this.ClienteService.showMessage('Cliente excluído com sucesso!');
        this.router.navigate(['/cliente']);
      });
    }

    cancel(): void {
      this.router.navigate(['/cliente']);
    }
}
