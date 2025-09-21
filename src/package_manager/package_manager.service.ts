import { Injectable } from '@nestjs/common';
import { IRequest, IResult, IProduct } from '../interfaces/index';
import availableBox from '../files/box_available.json';

interface IRequestList {
  pedidos: IRequest[];
}

const boxList = availableBox.map((box: [string, number, number, number]) => {
  const [id = 'Caixa sem nome', width, height, depth] = box;
  return {
    id,
    min: Math.min(width, height, depth),
    max: Math.max(width, height, depth),
    vol: width * height * depth,
  };
});

function recursivePatcher(id: number, productList: IProduct[]): IResult {
  const pList = productList
    .map((product: IProduct) => {
      const { altura, largura, comprimento } = product.dimensoes;
      return {
        id: product.produto_id,
        min: Math.min(altura, largura, comprimento),
        max: Math.max(altura, largura, comprimento),
        vol: altura * largura * comprimento,
      };
    })
    .sort((pA, pb) => pA.vol - pb.vol);

  // Tenta empacotar tudo de uma vez
  const majorSide = pList.reduce((cur, p) => cur + p.max, 0);
  const minorSide = pList.reduce((cur, p) => cur + p.min, 0);
  const totalVol = pList.reduce((cur, p) => cur + p.vol, 0);

  const [bestBox] = boxList
    .filter(
      (box) =>
        box.max >= majorSide && box.min >= minorSide && box.vol >= totalVol,
    )
    .sort((boxA, boxB) => boxA.vol - boxB.vol);

  // Se couber em todas as caixas
  if (bestBox)
    return {
      pedido_id: id,
      caixas: [
        {
          caixa_id: bestBox.id,
          produtos: pList.map((p) => p.id),
        },
      ],
    };
  if (productList.length < 2) {
    return {
      pedido_id: id,
      caixas: [
        {
          caixa_id: '',
          produtos: pList.map((p) => p.id),
          observacao: "Produto não cabe em nenhuma caixa disponível.",
        },
      ],
    }
  }
  const isolatedProduct: IProduct | undefined = productList.pop();
  if (!isolatedProduct) return { pedido_id: id, caixas: [] };
  const { caixas } = recursivePatcher(id, [isolatedProduct]);
  const newPack = recursivePatcher(id, productList);

  return {
    pedido_id: id,
    caixas: caixas.concat(newPack.caixas),
  };
}

@Injectable()
export class PackageManagerService {
  calculate(request: IRequestList): IResult[] {
    return request.pedidos.map((req: IRequest) => {
      const response = recursivePatcher(req.pedido_id, req.produtos);
      return (
        response || {
          pedido_id: req.pedido_id,
          caixas: [],
        }
      );
    });
  }
}
