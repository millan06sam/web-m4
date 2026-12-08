import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getUsers } from "../services/users.js";

export default function MemberList() {
  const [simulateCorrupt, setSimulateCorrupt] = useState(false);

  const { data, isPending, isError, error, isFetching } = useQuery({
    queryKey: ["users", simulateCorrupt],
    queryFn: () => getUsers(simulateCorrupt),
  });

  return (
    <section aria-labelledby="members-title">
      <h2 id="members-title">
        Club members {data && `(${data.members.length})`}{" "}
        {isFetching && <small>· updating…</small>}
      </h2>

      <label>
        <input
          type="checkbox"
          checked={simulateCorrupt}
          onChange={(e) => setSimulateCorrupt(e.target.checked)}
        />
        Simulate corrupt server data (validation demo)
      </label>

      {isPending && <p role="status">Loading members…</p>}
      {isError && <p role="alert" className="error">{error.message}</p>}

      {data && data.rejectedCount > 0 && (
        <p role="alert" className="warning">
          {data.rejectedCount} member(s) hidden: the server sent data that failed validation.
        </p>
      )}

      {data && data.members.length === 0 && <p>No members yet.</p>}

      {data && data.members.length > 0 && (
        <ul>
          {data.members.map((member) => (
            <li key={member.id}>
              <strong>{member.name}</strong> (@{member.username}) · {member.email}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}