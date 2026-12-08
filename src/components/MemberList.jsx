import { useQuery } from "@tanstack/react-query";
import { getUsers } from "../services/users.js";

export default function MemberList() {
  const { data, isPending, isError, error, isFetching } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  if (isPending) return <p role="status">Loading members…</p>;
  if (isError) return <p role="alert" className="error">{error.message}</p>;

  return (
    <section aria-labelledby="members-title">
      <h2 id="members-title">
        Club members ({data.length}) {isFetching && <small>· updating…</small>}
      </h2>

      {data.length === 0 ? (
        <p>No members yet.</p>
      ) : (
        <ul>
          {data.map((member) => (
            <li key={member.id}>
              <strong>{member.name}</strong> (@{member.username}) · {member.email}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}