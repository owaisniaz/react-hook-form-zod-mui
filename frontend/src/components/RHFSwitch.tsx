import { FormControlLabel, Switch } from "@mui/material";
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
export default function RHFSwitch<T extends FieldValues>({
  name,
  label,
}: Props<T>) {
  const { control } = useFormContext<T>();
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => {
        return (
          <FormControlLabel
            label={label}
            control={<Switch {...field} checked={field.value} />}
          />
        );
      }}
    />
  );
}
