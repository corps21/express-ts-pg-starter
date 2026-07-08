import { z } from 'zod';

export const envSchema = z.object({
    PORT: z.coerce.number().min(1),
    DATABASE_URL: z.string(),
})