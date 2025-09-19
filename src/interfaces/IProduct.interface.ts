interface IObjeto {
  altura: number;
  largura: number;
  comprimento: number;
}

export interface IProduct {
  produto_id: string;
  dimensoes: IObjeto;
}
