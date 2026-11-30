// The field for the contact us page. //
export default function ContactField({ id, label, wrapperId, ...inputProps }) {
  return (
    <div className="input-field" id={wrapperId}>
      <input id={id} name={id} placeholder={label.toUpperCase()} aria-label={label} required {...inputProps} />
    </div>
  );
}
