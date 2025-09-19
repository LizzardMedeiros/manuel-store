import { Module } from '@nestjs/common';
import { PackageManagerController } from './package_manager.controller';
import { PackageManagerService } from './package_manager.service';

@Module({
  controllers: [PackageManagerController],
  providers: [PackageManagerService],
})
export class PackageManagerModule {}
