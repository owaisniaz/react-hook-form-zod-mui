import { FormProvider, useForm } from "react-hook-form";
import Users from "./User.tsx";
import {type Schema } from "../types/schema.tsx";
import { schema } from "../types/schema.tsx";
import {zodResolver} from "@hookform/resolvers/zod";
import {DevTool} from "@hookform/devtools"
export default function UserProvider() {
  const methods = useForm<Schema>({
    mode:"all",
    resolver:zodResolver(schema)
  });

  const submitHandler =()=>{

  }
  return (
    <FormProvider {...methods}>
    <form onSubmit={methods.handleSubmit(submitHandler)}>
      <Users />
      
      </form>
    <DevTool control={methods.control} />
    </FormProvider>
  );
}
