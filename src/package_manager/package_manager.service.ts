import { Injectable } from '@nestjs/common';
import { IPackage, IProduct } from '../interfaces/index';
import availableBox from '../files/box_available.json';

@Injectable()
export class PackageManagerService {
  calculate(product: IProduct): IPackage {
    const minorSide = Math.min(
      product.dimensoes.altura,
      product.dimensoes.comprimento,
      product.dimensoes.largura,
    );
    const majorSide = Math.max(
      product.dimensoes.altura,
      product.dimensoes.comprimento,
      product.dimensoes.largura,
    );

    const box = availableBox
      // Organiza as caixas por volume
      .sort(
        (
          [w1, h1, d1]: [number, number, number],
          [w2, h2, d2]: [number, number, number],
        ) => w1 * h1 * d1 - w2 * h2 * d2,
      )
      // Encontra a caixa mais ápta
      .find(([w, h, d]: [number, number, number]) => {
        const min = Math.min(w, h, d);
        const max = Math.max(w, h, d);
        return majorSide <= max && minorSide <= min;
      });

    if (!box) throw new Error('Nenhuma caixa serve!');

    return {
      id: 0,
      products: [JSON.stringify(box)],
    };
  }
}
