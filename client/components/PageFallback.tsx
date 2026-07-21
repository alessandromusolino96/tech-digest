export function PageFallback() {
  return (
    <main className="page-fallback">
      <div className="container">
        <div className="page-fallback__box" role="status" aria-live="polite">
          Caricamento pagina…
        </div>
      </div>
    </main>
  );
}
