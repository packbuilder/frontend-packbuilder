import z from "zod";
import { ImageType } from "./enums";

// A user as seen by anyone. Unknown keys such as email are stripped when parsing.
export const publicUserSchema = z.object({
    id: z.number(),
    
    name: z.string(),
    imageValue: z.string(),
    imageType: z.coerce.string().pipe(z.enum(ImageType))
});

// The logged-in user's own data. Only use this for the session response.
export const userSchema = publicUserSchema.extend({
    email: z.string(),
    emailVerified: z.boolean()
});

export type PublicUser = z.infer<typeof publicUserSchema>
export type User = z.infer<typeof userSchema>