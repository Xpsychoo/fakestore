export function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-surface">
      <div className="page flex flex-col gap-3 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          A demo store using the{" "}
          <a href="https://fakestoreapi.com" className="font-medium text-ink hover:underline" target="_blank" rel="noopener noreferrer">
            Fake Store API
          </a>
          . No real orders or payments are taken.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <p>
            Built by{" "}
            <a href="https://ajaychoudhary.netlify.app/" className="font-medium text-ink hover:underline" target="_blank" rel="noopener noreferrer">
              Ajay Choudhary
            </a>
          </p>
          <a href="https://buymeachai.in/kumarajay27" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-linear-to-br from-amber-400 to-orange-500 px-3.5 py-1.5 text-sm font-bold text-amber-950 shadow-sm shadow-orange-500/30 transition hover:-translate-y-px hover:shadow-md hover:shadow-orange-500/40">
            <span aria-hidden="true">☕</span> Buy me a chai
          </a>
        </div>
      </div>
    </footer>
  );
}
