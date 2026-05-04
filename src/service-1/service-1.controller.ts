import { Controller, Get } from '@nestjs/common';
import { Service1Service } from './service-1.service';

// Service 1 (service)
// Intent: User management service to create/update/delete users
@Controller('service-1')
export class Service1Controller {
  constructor(private readonly service: Service1Service) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }
}
