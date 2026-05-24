import z from 'zod';

export const CreateCustomerSchema = z.object({
  name: z.string().min(2),
  username: z.string().min(2),
});

export type CreateCustomerDto = z.infer<typeof CreateCustomerSchema>;
