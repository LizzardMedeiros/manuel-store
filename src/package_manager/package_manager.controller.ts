import { Controller, Get } from '@nestjs/common';
import { PackageManagerService } from './package_manager.service';

@Controller('package-manager')
export class PackageManagerController {
  constructor(private readonly pkgService: PackageManagerService) {}

  @Get()
  getAll() {
    const p = {
      produto_id: '0',
      dimensoes: {
        altura: 10,
        comprimento: 5,
        largura: 2,
      }
    }
    return this.pkgService.calculate(p);
  }
}
