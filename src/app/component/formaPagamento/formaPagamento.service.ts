import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FormaPagamento } from './formaPagamento.model';

@Injectable({
  providedIn: 'root'
})
export class formaPagamentoService {

  baseUrl = 'http://localhost:8080/formapagamentos';

  constructor(private snackbar: MatSnackBar, private http: HttpClient) { }

  showMessage(msg: string): void {
    this.snackbar.open(msg, 'X', {
      duration: 3000, // Duração da mensagem em milissegundos
      horizontalPosition: 'right', // Posição horizontal
      verticalPosition: 'top' // Posição vertical
    });
  }

  create(formaPagamento: FormaPagamento): Observable<FormaPagamento> {
    return this.http.post<FormaPagamento>(this.baseUrl, formaPagamento);
  }

  read(): Observable<FormaPagamento[]> {
    return this.http.get<FormaPagamento[]>(this.baseUrl);
  }

  readById(fpgId: string): Observable<FormaPagamento> {
    const url = `${this.baseUrl}/${fpgId}`;
    return this.http.get<FormaPagamento>(url);
  }

  update(formaPagamento: FormaPagamento): Observable<FormaPagamento> {
    const url = `${this.baseUrl}/${formaPagamento.fpgId}`;
    return this.http.put<FormaPagamento>(url, formaPagamento);
  }

  delete(id: number): Observable<FormaPagamento> {
    const url = `${this.baseUrl}/${id}`;
    return this.http.delete<FormaPagamento>(url);
  }
}
