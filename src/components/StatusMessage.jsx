// Shows a message depending on it's type: error, succes, or null.//
export default function StatusMessage({ type, text }) {
  if (!text) return null;

  return (
    <p className={`message ${type}`} role={type === 'error' ? 'alert' : 'status'}>
      {text}
    </p>
  );
}
