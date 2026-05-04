import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Database2 } from './database-2.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Database2])],
  exports: [TypeOrmModule],
})
export class Database2Module {}
