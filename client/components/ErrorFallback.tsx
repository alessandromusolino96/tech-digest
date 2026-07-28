interface ErrorFallbackProps {
  error: Error;
  onReset: () => void;
}

export function ErrorFallback({ error, onReset }: ErrorFallbackProps) {
  return (
    <div className="error-panel" role="alert">
      <h2 className="error-panel__title">Qualcosa è andato storto</h2>
      <p className="error-panel__message">{error.message}</p>
      <div className="error-panel__actions">
        <button type="button" className="btn btn--primary" onClick={onReset}>
          Riprova
        </button>
      </div>
    </div>
  );
}
