import { Button, Stack, TextField, Typography } from "@mui/material";
import { Fragment, useEffect } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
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
import RHFTextField from "../../components/RHFTextField";
import { useWatch } from "react-hook-form";
import RHFSwitch from "../../components/RHFSwitch";
import { useField } from "@mui/x-date-pickers/internals";
export default function Users() {
  const {
    register,
    formState: { errors },
    watch,
    control,
    unregister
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

  const isTeacher = useWatch({ control, name: "isTeacher" });
  const { append, fields, remove ,replace} = useFieldArray({
    control,
    name: "students",
  });

  useEffect(()=>{
if(!isTeacher){
  replace([]);
  // or we can students:undefined
  unregister("students")
}
  },[isTeacher])
  return (
    <Stack
      sx={{
        gap: 2,
      }}
    >
      {watch("email")}
      <RHFTextField<Schema> name="name" label="Name" />
      {/* <TextField
        {...register("name")}
        label={"Name"}
        error={!!errors.name?.message}
        helperText={errors?.name?.message}
      /> */}
      {/* <TextField
        {...register("email")}
        label={"email"}
        error={!!errors.email?.message}
        helperText={errors.email?.message}
      /> */}
      <RHFTextField<Schema> name="email" label="Email" />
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
      <RHFCalendarRange<Schema> name="formerEmployementPeriod" />
      <RHFSlider<Schema> name="salaryRange" label="Salar Range" />
        <RHFSwitch<Schema> name="isTeacher"  label="Switch" />
      {isTeacher && (
        <Button
          onClick={() => {
            append({name:""});
          }}
        >
          Add More
        </Button>
      )}

      {fields.map((field, index) => (
        <Fragment key={field.id}>
          <RHFTextField name={`students.${index}.name`} label="Name" key={field.id} />
          <Button color="error" onClick={() => remove(index)}>
            Remove
          </Button>
        </Fragment>
      ))}
    </Stack>
  );
}
