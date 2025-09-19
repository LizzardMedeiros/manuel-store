import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { PackageManagerController } from './package_manager/package_manager.controller';
import { PackageManagerService } from './package_manager/package_manager.service';
import { AppService } from './app.service';

@Module({
  imports: [],
  controllers: [AppController, PackageManagerController],
  providers: [AppService, PackageManagerService],
})

export class AppModule {}
