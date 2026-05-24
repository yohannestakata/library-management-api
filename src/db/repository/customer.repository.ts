import { Inject, Injectable } from '@nestjs/common';
import DATABASE from '../database.token';
import { type DrizzleDB } from '../database.module';
import {
  customers,
  CustomerInsert,
  Customer,
} from '../schema/customers.schema';

@Injectable()
export class CustomerRepository {
  constructor(@Inject(DATABASE) private readonly db: DrizzleDB) {}

  public async createCustomer(values: CustomerInsert): Promise<Customer> {
    const [user] = await this.db.insert(customers).values(values).returning();

    return user;
  }
}
