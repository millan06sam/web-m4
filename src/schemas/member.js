import { z } from "zod";

export const POSITIONS = ["goalkeeper", "defender", "midfielder", "forward"];

//this is what a person may submti in the sign up form
export const memberFormSchema = z
  .object({
    name: z.string().min(2, "Your name is too short"),
    username: z
      .string()
      .min(3, "Your username needs at least 3 characters")
      .refine((value) => !value.includes(" "), {
        error: "Your username can't contain spaces",
      }),
    email: z.email("Invalid email"),
    password: z.string().min(8, "Your password needs at least 8 characters"),
    repeatPassword: z.string(),
    age: z.coerce
      .number()
      .int("Your age must be a whole number")
      .min(16, "You must be at least 16 to join the club")
      .max(99, "Please enter a real age"),
    position: z.enum(POSITIONS, { error: "Choose your preferred position" }),
    acceptsRules: z.literal(true, { error: "You must accept the club rules" }),
  })
  .refine((data) => data.password === data.repeatPassword, {
    error: "Passwords do not match",
    path: ["repeatPassword"],
  });

//what gets accepted from the server for each mmeber in thelist.
export const userSchema = z.object({
  id: z.number(),
  name: z.string(),
  username: z.string(),
  email: z.email(),
});

export const userListSchema = z.array(userSchema);