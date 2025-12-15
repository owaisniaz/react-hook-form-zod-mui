import { TextField,} from "@mui/material";
import {
  Controller,
  useFormContext,
  type FieldValues,
  type Path,
} from "react-hook-form";
type Props<T> = {
  name: Path<T>;
  label: string;
};
export default function RHFTextField<T extends FieldValues>({
  name,
  label,
}: Props<T>) {
  const { control } = useFormContext();
  return (
    <>
      {/* <Typography>{label}</Typography> */}
      <Controller
        name={name}
        control={control}
        render={({ field, fieldState: { error } }) => {
          return (
            <TextField {...field} error={!!error} helperText={error?.message}  label={label}/>
          );
        }}
      />
    </>
  );
}

//Tree graph dynamic programming
