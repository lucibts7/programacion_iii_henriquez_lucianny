import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello Lucianny Henriquez!';
  }

  getHealth(): any {
    return {
      service: 'resistance-api',
      autor: 'Lucianny Henriquez',
      version: '0.0.1'
    };
  }
}
