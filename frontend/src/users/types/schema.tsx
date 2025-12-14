import { z } from "zod";
import { patterns } from "../../constants";
export const schema = z.object({
  name: z.string().min(1, { message: "Required" }),
  email: z
    .string()
    .min(1, { message: "Email is Required" })
    .refine((email) => patterns.email.test(email)),
  states: z.array(z.string()).min(1).max(2),
  languagesSpoken: z.array(z.string()),
  gender: z.string().min(1),
  skills: z.array(z.string()).max(2),
  registrationDateAndTime: z.date(),
  formerEmployementPeriod: z.array(z.date()).max(2).min(2),
  salaryRange: z.array(z.number()).max(2),
  isTeacher: z.boolean(),
});

export type Schema = z.infer<typeof schema>;

export const defaultValues: Schema = {
  name: "",
  email: "",
  states: [],
  languagesSpoken: [],
  gender: "",
  skills: [],
  registrationDateAndTime: new Date(),
  formerEmployementPeriod: [new Date(), new Date()],
  salaryRange: [0, 2000],
  isTeacher: false,
};
