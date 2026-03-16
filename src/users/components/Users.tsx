import { useForm } from "react-hook-form";

const Users = () => {
  const {
    register,
    formState: { errors },
  } = useForm<{ email: string }>({ mode: "all" }); //mode: all makes the error message to be display when user leaves the input, otherwise the error only shows when submit

  return (
    <form>
      <h1>Form</h1>
      <input
        {...register("email", {
          required: { value: true, message: "The email is required" },
        })}
      />
      <p>{errors.email?.message}</p>
    </form>
  );
};

export default Users;
