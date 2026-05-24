import { Module } from '@nestjs/common';
import { DatabaseModule } from './db/database.module';
import { CreateCustomerController } from './controllers/customer/create-customer.controller';
import { CUSTOMER_HANDLERS } from './command';
import { ConfigModule } from '@nestjs/config';
import { CqrsModule } from '@nestjs/cqrs';

@Module({
  imports: [
    DatabaseModule,
    ConfigModule.forRoot({ isGlobal: true }),
    CqrsModule,
  ],
  providers: [...CUSTOMER_HANDLERS],
  controllers: [CreateCustomerController],
})
export class LibraryModule {}
