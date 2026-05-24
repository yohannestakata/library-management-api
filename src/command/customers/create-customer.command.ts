export class CreateCustomerCommand {
  constructor(public readonly values: { username: string; name: string }) {}
}
