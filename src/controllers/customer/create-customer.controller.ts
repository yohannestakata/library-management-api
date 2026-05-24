import { Body, Controller, Post } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { CreateCustomerCommand } from 'src/command/customers/create-customer.command';
import {
  CreateCustomerSchema,
  type CreateCustomerDto,
} from 'src/dto/customers/create-customer.dto';
import { ZodValidationPipe } from 'src/pipes/zod-validation.pipe';

@Controller('customers')
export class CreateCustomerController {
  constructor(private readonly commandBus: CommandBus) {}

  @Post()
  public async createCustomer(
    @Body(new ZodValidationPipe(CreateCustomerSchema)) body: CreateCustomerDto,
  ): Promise<void> {
    await this.commandBus.execute(new CreateCustomerCommand(body));
  }
}
