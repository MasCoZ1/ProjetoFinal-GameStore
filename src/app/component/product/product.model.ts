// product.model.ts
export interface Product {
    proId?: number;
    proNome: string;
    proDescricao?: string;
    proPrecoCusto: number | null;
    proPrecoVenda: number | null;
    proQuantidadeEstoque: number | null;
    proCategoria?: string;
    proCodigoBarras?: string;
    proMarca?: string;
    proUnidadeMedida?: string;
    proAtivo: boolean;
    proDataCadastro?: string;
    proDataAtualizacao?: string;
    proImagem?: string; // Campo para armazenar a URL da imagem
}
