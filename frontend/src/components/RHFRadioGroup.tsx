import {
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
} from "@mui/material";
import { Controller, type FieldValues, type Path } from "react-hook-form";
import { useFormContext } from "react-hook-form";
import type { Option } from "../types/Option";
type Props<T extends FieldValues> = {
  name: Path<T>;
  label: string;
  options?: Option[];
};
export default function RHFRadioGroup<T extends FieldValues>({
  label,
  name,
  options,
}: Props<T>) {
  const { control } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState: { error } }) => {
        return (
          <FormControl {...field} error={!!error}>
            <FormLabel>{label}</FormLabel>
            <RadioGroup>
              {options?.map((option) => (
                <FormControlLabel
                  value={option?.id}
                  control={
                    <Radio
                      checked={field?.value === option.id}
                      key={option.id}
                    />
                  }
                  label={option.label}
                  key={option.id}
                />
              ))}
            </RadioGroup>
          </FormControl>
        );
      }}
    />
  );
}
