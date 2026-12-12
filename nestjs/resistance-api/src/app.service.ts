import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello Byron García!';
  }

   getHealth(): any {
    return {
      service: 'resitance-api',
      autor: 'Doc. Byron García',
      version: '0.0.1'
    };
  }

}

