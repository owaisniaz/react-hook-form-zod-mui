import { useForm } from "react-hook-form";
import { defaultValues } from "../types/schema";
export default function Users() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<{ email: string }>({
    mode: "all",
    defaultValues,
  });
  //what is the register here  register give all properites that input needs as a props
  //such as disable ,onBlur, ,onChange

  //in register() 1st params = property name, 2nd parameter validation obj same as property we define in control

  const submitHandler = () => {
    console.log("Form Submitted");
  };
  return (
    <form onSubmit={handleSubmit(submitHandler)}>
      <input
        {...register("email", {
          required: { value: true, message: "The email is required" },
          maxLength: { value: 10, message: "The max value will be 10" },
        })}
      />
      <p>{errors.email?.message}</p>
    </form>
  );
}
