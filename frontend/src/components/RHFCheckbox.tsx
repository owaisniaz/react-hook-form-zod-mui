import {
  Checkbox,
  FormControl,
  FormControlLabel,
  FormGroup,
  FormHelperText,
  FormLabel,
} from "@mui/material";
import {
  Controller,
  useFormContext,
  type FieldValues,
  type Path,
} from "react-hook-form";
import type { Option } from "../types/Option";

type Props<T> = {
  name: Path<T>;
  label: string;
  options?: Option[];
};
export default function RHFCheckboxGroup<T extends FieldValues>({
  name,
  label,
  options,
}: Props<T>) {
  const { control } = useFormContext<T>();
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange, ref }, fieldState: { error } }) => {
        return (
          <FormControl error={!!error}>
            <FormLabel>{label}</FormLabel>
            <FormGroup>
              {options?.map((option) => (
                <FormControlLabel
                  key={option.id}
                  control={
                    <Checkbox
                      checked={value?.includes(option?.id)}
                      key={option.id}
                      onChange={() => {
                        if (value?.includes(option.id)) {
                          onChange(
                            (value as string[]).filter(
                              (item) => item != option.id
                            )
                          );
                        } else {
                          onChange([...value, option.id]);
                        }
                      }}
                    />
                  }
                  label={option?.label}
                />
              ))}
            </FormGroup>
            <FormHelperText>{error?.message }</FormHelperText>
          </FormControl>
        );
      }}
    />
  );
}
