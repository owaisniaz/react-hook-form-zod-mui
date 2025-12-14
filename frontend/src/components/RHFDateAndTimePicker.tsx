import {
  Controller,
  useFormContext,
  type FieldValues,
  type Path,
} from "react-hook-form";
import { LocalizationProvider ,DateTimePicker,} from "@mui/x-date-pickers";
import {AdapterDateFns} from "@mui/x-date-pickers/AdapterDateFns"

type Props<T extends FieldValues> = {
  name: Path<T>;
  options?: [];
  label:string
};

export default function RHFDAteTimePicker<T extends FieldValues>({
  name,
  label
}: Props<T>) {
  const { control } = useFormContext<T>();
  return (
    <Controller
      name={name}
      control={control}
      render={({field}) => {
        return <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DateTimePicker label={label} {...field} />
        </LocalizationProvider>;
      }}
    />
  );
}
