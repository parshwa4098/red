/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Employee } from './employee.model';

@Module({
  imports: [SequelizeModule.forFeature([Employee])],
  controllers: [],
  providers: [],
  exports: [],
})
export class EmployeesModule {}
