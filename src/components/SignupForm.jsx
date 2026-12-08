import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { memberFormSchema, POSITIONS } from "../schemas/member.js";
import { createUser } from "../services/users.js";
import FieldError from "./FieldError.jsx";

export default function SignupForm() {
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(memberFormSchema),
    defaultValues: {
      name: "",
      username: "",
      email: "",
      password: "",
      repeatPassword: "",
      age: "",
      position: "",
      acceptsRules: false,
    },
  });

  const mutation = useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      reset();
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  function onSubmit(data) {
    mutation.mutate(data);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <h2>Join the club</h2>

      <label htmlFor="name">Full name</label>
      <input
        id="name"
        autoComplete="name"
        aria-invalid={!!errors.name}
        aria-describedby={errors.name ? "name-error" : undefined}
        {...register("name")}
      />
      <FieldError id="name-error" error={errors.name} />

      <label htmlFor="username">Username</label>
      <input
        id="username"
        autoComplete="username"
        aria-invalid={!!errors.username}
        aria-describedby={errors.username ? "username-error" : undefined}
        {...register("username")}
      />
      <FieldError id="username-error" error={errors.username} />

      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        autoComplete="email"
        placeholder="name@example.com"
        aria-invalid={!!errors.email}
        aria-describedby={errors.email ? "email-error" : undefined}
        {...register("email")}
      />
      <FieldError id="email-error" error={errors.email} />

      <label htmlFor="password">Password</label>
      <input
        id="password"
        type="password"
        autoComplete="new-password"
        aria-invalid={!!errors.password}
        aria-describedby={errors.password ? "password-error" : undefined}
        {...register("password", { deps: ["repeatPassword"] })}
      />
      <FieldError id="password-error" error={errors.password} />

      <label htmlFor="repeatPassword">Repeat password</label>
      <input
        id="repeatPassword"
        type="password"
        autoComplete="new-password"
        aria-invalid={!!errors.repeatPassword}
        aria-describedby={errors.repeatPassword ? "repeatPassword-error" : undefined}
        {...register("repeatPassword")}
      />
      <FieldError id="repeatPassword-error" error={errors.repeatPassword} />

      <label htmlFor="age">Age</label>
      <input
        id="age"
        type="number"
        aria-invalid={!!errors.age}
        aria-describedby={errors.age ? "age-error" : undefined}
        {...register("age")}
      />
      <FieldError id="age-error" error={errors.age} />

      <fieldset aria-describedby={errors.position ? "position-error" : undefined}>
        <legend>Preferred position</legend>
        {POSITIONS.map((position) => (
          <label key={position}>
            <input type="radio" value={position} {...register("position")} />
            {position}
          </label>
        ))}
      </fieldset>
      <FieldError id="position-error" error={errors.position} />

      <label>
        <input
          type="checkbox"
          aria-invalid={!!errors.acceptsRules}
          aria-describedby={errors.acceptsRules ? "acceptsRules-error" : undefined}
          {...register("acceptsRules")}
        />
        I accept the club rules
      </label>
      <FieldError id="acceptsRules-error" error={errors.acceptsRules} />

      <button disabled={mutation.isPending}>
        {mutation.isPending ? "Signing up…" : "Join the club"}
      </button>

      {mutation.isSuccess && (
        <p role="status" className="ok">
          Welcome, {mutation.data.name}! Your member number is {mutation.data.id}.
        </p>
      )}
      {mutation.isError && (
        <p role="alert" className="error">{mutation.error.message}</p>
      )}
    </form>
  );
}