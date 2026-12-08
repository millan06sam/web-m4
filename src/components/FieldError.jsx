export default function FieldError({ id, error }) {
  if (!error) return null;

  return (
    <p id={id} role="alert" className="error">
      {error.message}
    </p>
  );
}