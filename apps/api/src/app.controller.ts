import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get('health')
  health() {
    return { ok: true, service: 'whatsapp-messenger-api', version: '0.1.0' };
  }
}
