import { Controller, Post, Body, NestMiddleware } from '@nestjs/common';
import { PackageManagerService } from './package_manager.service';
import { IRequest, IResult } from 'src/interfaces';

interface IRequestList {
  pedidos: IRequest[];
}

interface IRequestResult {
  pedidos: IResult[];
}

@Controller('package-manager')
export class PackageManagerController {
  constructor(private readonly pkgService: PackageManagerService) {}

  @Post()
  calculate(@Body() payload: IRequestList): IRequestResult {
    const response: IResult[] = this.pkgService.calculate(payload);
    return {
      pedidos: response
    }
  }
}
