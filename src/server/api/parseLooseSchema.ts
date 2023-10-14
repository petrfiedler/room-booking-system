import { TRPCError } from '@trpc/server';
import { z } from 'zod';

export const parseLooseSchema = <TSchema extends z.Schema>({
  input,
  schema,
  defaultValue,
}: {
  input?: string;
  schema: TSchema;
  defaultValue?: z.infer<TSchema>;
}): z.infer<TSchema> | undefined => {
  try {
    if (input === undefined) return defaultValue;

    const json = JSON.parse(input);
    return schema.parse(json);
  } catch (err) {
    throw new TRPCError({ code: 'BAD_REQUEST', message: 'Validating loose schema input error' });
  }
};
