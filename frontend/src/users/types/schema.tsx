import { z } from "zod";
import { patterns } from "../../constants";
// z.intersaction works like  this Tyoe
type Type1 ={

}
type Type2 ={};
type Type3 = {};
type Type4 = Type1 &(Type2 | Type3 )
export const schema = z.intersection(z.object({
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
}),
z.discriminatedUnion("variant",[
  z.object({variant:z.literal("create")}),
  z.object({variant:z.literal("edit"),id:z.string().min(1)})
])
).and(z.union([
  z.object({isTeacher:z.literal(false)}),
  z.object({isTeacher:z.literal(true),

    students:z.array(
      z.object({
        name:z.string().min(4)
      })
    )
  })
]))

export type Schema = z.infer<typeof schema>;

export const defaultValues: Schema = {
  variant:"create",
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
