import { userSchema } from "../schemas/member.js";

const API_URL = import.meta.env.VITE_API_URL;

// Demo only: breaks the first member's email to prove validation catches it
function corruptFirstMember(users) {
  const [first, ...rest] = users;
  return [{ ...first, email: "not-an-email" }, ...rest];
}

export async function getUsers(simulateCorrupt) {
  const response = await fetch(`${API_URL}/users`);

  if (!response.ok) {
    throw new Error(`Could not load the members (HTTP ${response.status})`);
  }

  const json = await response.json();

  if (!Array.isArray(json)) {
    throw new Error("The server did not send a list of members");
  }

  const users = simulateCorrupt ? corruptFirstMember(json) : json;
  const results = users.map((user) => userSchema.safeParse(user));
  const members = results.filter((result) => result.success).map((result) => result.data);

  return { members, rejectedCount: results.length - members.length };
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