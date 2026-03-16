import { Autocomplete, TextField, Typography } from "@mui/material";
import { useForm, type SubmitHandler } from "react-hook-form";

const skills = ["HTML", "CSS", "JavaScript", "TypeScript", "React"];
type FormFields = {
  email: string;
  password: string;
};

const MuiAutocomplete = () => {
  const { register, handleSubmit } = useForm<FormFields>();

  const onSubmit: SubmitHandler<FormFields> = (data) => {
    console.log(data);
  };

  return (
    <div>
      <Typography variant="h1">Hello</Typography>
      <Autocomplete
        sx={{ width: 300, bgcolor: "secondary.main" }}
        options={skills}
        renderInput={(params) => <TextField {...params} />}
      />
      <form onSubmit={handleSubmit(onSubmit)}>
        <input {...register("email")} type="text" placeholder="Email" />
        <input {...register("password")} type="text" placeholder="Password" />
        <input type="submit" />
      </form>
    </div>
  );
};

export default MuiAutocomplete;
//
