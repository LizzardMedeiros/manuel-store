/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Test, TestingModule } from '@nestjs/testing';
import { PackageManagerController } from './package_manager.controller';
import { PackageManagerService } from './package_manager.service';
import mock from '../../test/mock_input.json';

describe('PackageManagerController', () => {
  let controller: PackageManagerController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PackageManagerController],
      providers: [PackageManagerService],
    }).compile();

    controller = module.get<PackageManagerController>(PackageManagerController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('Should returns with correct format', () => {
    const response = controller.calculate(mock);
    expect.objectContaining({ pedidos: expect.arrayContaining([]) });

    const expectedStructure = {
      pedido_id: expect.any(Number),
      caixas: expect.arrayContaining([
        expect.objectContaining({
          caixa_id: expect.any(String),
          produtos: expect.arrayContaining([expect.any(String)]),
        }),
      ]),
    };

    expect(Array.isArray(response.pedidos)).toBe(true);
    expect(response.pedidos.length).toBeGreaterThan(0);

    response.pedidos.forEach((item) => {
      expect(item).toMatchObject(expectedStructure);
    });
  });
});
