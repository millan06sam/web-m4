# Club sign-up

Mission **M4 · Full Contact Forms**, Web Development I (U-tad).

A football club membership sign-up: a validated form to join the club, plus the list of current club members loaded from an API.

## How to run it

```
npm install
npm run dev
```
Open http://localhost:5173. The API address is set in `.env` (`VITE_API_URL`).

## What it does

- **Sign-up form** (React Hook Form + Zod): full name, username, email, password + repeat, age, preferred position and accepting the club rules.
  - Club rules in the schema: minimum age 16, username without spaces, passwords must match (cross-field `.refine`).
  - Accessible errors: labels, `aria-invalid`, `aria-describedby`, `role="alert"`, and focus moves to the first field with an error.
- **Sending** with TanStack Query `useMutation` (POST to `/users`). On success the form resets and the `["users"]` query is invalidated so the list is fetched again.
- **Members list** with `useQuery`: loading, error, empty and "updating…" states.
- **API**: [JSONPlaceholder](https://jsonplaceholder.typicode.com/), the course's test API. It answers the POST with the new member (id 11) but doesn't really store it, so the re-fetched list still shows the original 10 members.

## Bonus: validating the API response

Every member received from the API is checked with `userSchema.safeParse` in `src/services/users.js`. Invalid members are hidden and counted, instead of breaking the whole list.

JSONPlaceholder always sends valid data, so the list has a **"Simulate corrupt server data"** checkbox: it changes the first member's email to `"not-an-email"` before validation. Result: Zod rejects that member, the list shows 9 and a warning says "1 member(s) hidden".

## Structure

```
src/
├── main.jsx                  QueryClientProvider + React Query DevTools
├── App.jsx                   page layout
├── schemas/member.js         Zod schemas (form + API response)
├── services/users.js         fetch functions (getUsers, createUser)
└── components/
    ├── SignupForm.jsx        RHF + zodResolver + useMutation
    ├── MemberList.jsx        useQuery + corrupt-data demo
    └── FieldError.jsx        accessible error message
```

## AI usage

Used Claude Opus 5.5 To analyse and explain main parts of the mission before starting. 

Prompt: Analyze and explain the following requirements. I have looked over the theory and I have an okay idea of it but Im still not 100% confident/comfortable, e.g. React Hook Form	Uncontrolled form with RHF, accessible errors and careful, Validation with Zod	Expressive schema (refinements, custom messages) wired up with zodResolver, and TanStack Query	useQuery/useMutation with well-designed keys and correct invalidation.

DO NOT give me any answers, or completed code. You are teaching, not doing it for me. Help me setup the first steps of the assignment lightly going through what I mentioned above. Remember to stay inside the boundaries of the theory. You are allowed to use things from outside the theory only if its strictly necessary, and if you do, make sure you explain: 1. why you chose that method 2. why you avoided the course material method and the difference between both 3. explain the method, give examples, and cite sources.

For the bonus requirement of the assignment, AI proposed a better implementation that didnt require editting the code everytime I wanted to force an error for Zod to catch, so it proposed a checkbox to simulate corrupt server data, a demo. So right after the data arrives and before Zod check its, the app changes the first persons email to "not-an"email". Zod sees an invalid email, rejects that person, and the page shows 9 members plus "1members(s) hidden: the server sent data that failed validation" so instead of breaking the rules which is what the theory suggested, you do it quickly/efficiently in one click. Its basically the same proof but without editting the code everytime. Its also important to note that this all has to be done because JSONPlaceholder always sends valid data, so this is necessary for that extra bonus.

## Autopsy

I didnt have much choice fatigue in this assignment-- the only thing I went back on fourth for a bit was deciding the API, which I went with the JSONPlaceholder which is what the course recommends, although I couldve done some research and gone with a different one since JSONplaceholder simulates saving data. I ruled out using a real local fake server that saves data for real because I didnt want to dabble too much in stuff thats outside course material and also because the invalidation code would be the same anyways.
