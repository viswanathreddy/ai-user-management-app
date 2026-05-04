import { Module } from '@nestjs/common';
import { Service1Module } from './service-1/service-1.module';
import { Database2Module } from './database-2/database-2.module';

@Module({
  imports: [Service1Module, Database2Module],
})
export class AppModule {}
