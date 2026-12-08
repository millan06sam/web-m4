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
}