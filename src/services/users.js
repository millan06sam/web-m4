import { userListSchema } from "../schemas/member.js";

const API_URL = import.meta.env.VITE_API_URL;

export async function getUsers() {
  const response = await fetch(`${API_URL}/users`);

  if (!response.ok) {
    throw new Error(`Could not load the members (HTTP ${response.status})`);
  }

  const json = await response.json();
  const result = userListSchema.safeParse(json);

  if (!result.success) {
    throw new Error("The server sent member data in an unexpected format");
  }

  return result.data;
}

export async function createUser(formData) {
  const { repeatPassword, acceptsRules, ...newMember } = formData;

  const response = await fetch(`${API_URL}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newMember),
  });

  if (!response.ok) {
    throw new Error(`Could not complete the sign-up (HTTP ${response.status})`);
  }

  return response.json();
}