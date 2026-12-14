import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return '¡Bienvenido a Estacionamiento Digital!';
  }

  getHealth(): any {
    return {
      service: 'estacionamiento-api',
      autor: 'Lucianny Henriquez',
      version: '0.0.1'
    };
  }
}