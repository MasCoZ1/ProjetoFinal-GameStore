export interface FormaPagamento {
    fpgId?: number;                      // ID da forma de pagamento (opcional)
    fpgDescricao: string;                // Descrição
    fpgAtivo: boolean;                   // Se está ativa
    fpgTipo: string;                     // Tipo (ex: Crédito, Débito)
    fpgPermiteParcelamento?: boolean;   // Se permite parcelamento
    fpgNumeroMaxParcelas?: number;      // Número máximo de parcelas
    fpgTaxaAdicional?: number;          // Taxa adicional (em %)
  }
  