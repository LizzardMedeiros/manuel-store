import { Test, TestingModule } from '@nestjs/testing';
import { PackageManagerController } from './package_manager.controller';

describe('PackageManagerController', () => {
  let controller: PackageManagerController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PackageManagerController],
    }).compile();

    controller = module.get<PackageManagerController>(PackageManagerController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
