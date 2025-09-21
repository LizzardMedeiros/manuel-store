/* eslint-disable @typescript-eslint/no-unsafe-return */
import { Controller, Get, Post, Body } from '@nestjs/common';
import jwt from 'jsonwebtoken';
import { AppService } from './app.service';
import whitelist from './files/whitelist.json';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post('login')
  getToken(@Body() data: { name: string }): string {
    const wl: string[] = whitelist;
    const name: string = data.name;

    return jwt.sign(
      {
        issuer: 'manuel_store',
        payload: {
          canAccess: wl.includes(name),
        },
      },
      process.env.SECRET || 'default_secret',
    );
  }
}
