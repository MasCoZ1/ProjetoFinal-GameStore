import { HttpClient } from "@angular/common/http"; 
import { Injectable } from "@angular/core"; 
import { MatSnackBar } from "@angular/material/snack-bar";
import { Observable } from "rxjs"; 
import { Cliente } from './cliente.model'; 


@Injectable({
  providedIn: 'root'
})
export class ClienteService {

  baseUrl = "http://localhost:8080/clientes"

  constructor(private snackbar: MatSnackBar, private http: HttpClient) { }

  showMessage(msg: string): void {
        this.snackbar.open(msg, 'X', {
            duration: 3000, // Duração da mensagem em milissegundos
            horizontalPosition: "right", // Posição horizontal
            verticalPosition: "top" // Posição vertical
        });
    }

    create(cliente: Cliente): Observable<Cliente> {
      return this.http.post<Cliente>(this.baseUrl, cliente);
    }

    read(): Observable<Cliente[]>{
      return this.http.get<Cliente[]>(this.baseUrl);
    }

    readById(id: string): Observable<Cliente> {
      const url = `${this.baseUrl}/${id}`;
      return this.http.get<Cliente>(url);
    }

    update(cliente: Cliente): Observable<Cliente>{
      const url = `${this.baseUrl}/${cliente.cliId}`;
      return this.http.put<Cliente>(url, cliente);
    }

    delete(id: number): Observable<void>{
      const url = `${this.baseUrl}/${id}`;
      return this.http.delete<void>(url);
    }
}
