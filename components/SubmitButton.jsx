// When a button is busy, it shows Working so that it can't be continuously clicked.\\
export default function SubmitButton({ busy, label, busyLabel = 'Working…', className }) {
  return (
    <button type="submit" className={className} disabled={busy}>
      {busy ? (
        <>
          <span className="spinner small" aria-hidden="true"></span>
          {busyLabel}
        </>
      ) : (
        label
      )}
    </button>
  );
}
