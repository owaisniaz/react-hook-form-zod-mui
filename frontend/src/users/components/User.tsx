import { Stack, TextField, Typography } from "@mui/material";
import { useEffect } from "react";
import { useFormContext } from "react-hook-form";
import RHFAutocomplete from "../../components/RHFAutoComplete";
import { type Schema } from "../types/schema";
import {
  useGenders,
  useLanguages,
  useStates,
  useSkills,
} from "../services/queries";
import { RHFToggleButtonGroup } from "../../components/RHFToggleButtonButton";
import RHFRadioGroup from "../../components/RHFRadioGroup";
import RHFCheckboxGroup from "../../components/RHFCheckbox";
import RHFDAteTimePicker from "../../components/RHFDateAndTimePicker";
import RHFCalendarRange from "../../components/RHFCalendarRange";
import RHFSlider from "../../components/RHFSlider";
// import useQueryState
export default function Users() {
  const {
    register,
    formState: { errors },
    watch,
  } = useFormContext<Schema>();

  useEffect(() => {
    const sub = watch((value) => {
      console.log(value);
    });
    return sub.unsubscribe();
  }, [watch]);
  const statesQuery = useStates();
  const languageQuery = useLanguages();
  const genderQuery = useGenders();
  const skillsQuery = useSkills();
  return (
    <Stack
      sx={{
        gap: 2,
      }}
    >
      {watch("email")}
      <TextField
        {...register("name")}
        label={"Name"}
        error={!!errors.name?.message}
        helperText={errors?.name?.message}
      />
      <TextField
        {...register("email")}
        label={"email"}
        error={!!errors.email?.message}
        helperText={errors.email?.message}
      />
      <RHFAutocomplete<Schema>
        name={"states"}
        label="Sates"
        options={statesQuery?.data}
      />
      <RHFToggleButtonGroup<Schema>
        name={"languagesSpoken"}
        options={languageQuery.data}
      />
      <RHFRadioGroup<Schema>
        label={"Gender"}
        name="gender"
        options={genderQuery.data}
      />
      <RHFCheckboxGroup<Schema>
        label={"Skills"}
        name="skills"
        options={skillsQuery.data}
      />
      <RHFDAteTimePicker<Schema>
        label={"Date Time Picker"}
        name="registrationDateAndTime"
      />
      <Typography>Date Range </Typography>
      <RHFCalendarRange<Schema>  name="formerEmployementPeriod"/>
        <RHFSlider<Schema> name="salaryRange" label="Salar Range"/>
      <button type="submit">Submit</button>
    </Stack>
  );
}
