import { TestBed } from '@angular/core/testing';

import { formaPagamentoService } from './formaPagamento.service';

describe('PformaPagamentoService', () => {
  let service: formaPagamentoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(formaPagamentoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
