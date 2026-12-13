// A CSS-only phone frame with a stylised preview of the app's home screen.
// It is decoration, not a screenshot. Replace it with real screenshots when available.
export function PhoneMockup() {
  const tiles = [
    { label: "Today's sales", value: "KES ••••" },
    { label: "Low stock", value: "4 items" },
    { label: "M-Pesa today", value: "KES ••••" },
  ];
  return (
    <div aria-hidden="true" className="mx-auto w-64 rounded-[2.5rem] border-[10px] border-ink bg-white p-4 shadow-2xl">
      <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-line" />
      <div className="rounded-2xl bg-brand p-4 text-white">
        <p className="text-xs opacity-80">Business overview</p>
        <p className="mt-1 text-2xl font-bold">Sell smarter</p>
      </div>
      <div className="mt-4 space-y-3">
        {tiles.map(tile => (
          <div key={tile.label} className="flex items-center justify-between rounded-xl border border-card-line bg-canvas px-3 py-3">
            <span className="text-xs text-muted">{tile.label}</span>
            <span className="text-sm font-semibold text-ink">{tile.value}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-xl bg-accent-soft px-3 py-3 text-center text-sm font-semibold text-white">Record a sale</div>
    </div>
  );
}
