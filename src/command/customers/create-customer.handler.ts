import { Inject } from '@nestjs/common';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { CreateCustomerCommand } from './create-customer.command';
import { CustomerRepository } from '../../db/repository/customer.repository';

@CommandHandler(CreateCustomerCommand)
export class CreateCustomerHandler implements ICommandHandler<CreateCustomerCommand> {
  constructor(
    @Inject(CustomerRepository) private readonly repository: CustomerRepository,
  ) {}

  public async execute(command: CreateCustomerCommand): Promise<void> {
    await this.repository.createCustomer(command.values);
  }
}
