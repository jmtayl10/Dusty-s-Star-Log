/*
Returns the login and password forms' label and input pair as siblings. 
No wrapper div, but the css still applies.
*/
export default function FormField({ id, label, hint, ...inputProps }) {
  const hintId = hint ? `${id}-hint` : undefined;

  return (
    <>
      <label htmlFor={id}>{label}</label>
      <input id={id} aria-describedby={hintId} {...inputProps} />
      {hint && (
        <span id={hintId} className="auth-hint">
          {hint}
        </span>
      )}
    </>
  );
}
