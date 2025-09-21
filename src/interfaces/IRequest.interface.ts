import { IProduct } from './IProduct.interface';

interface IBox {
  caixa_id: any;
  produtos: string[];
  observacao?: string | null;
}

export interface IRequest {
  pedido_id: number;
  produtos: IProduct[];
}

export interface IResult {
  pedido_id: number;
  caixas: IBox[];
}