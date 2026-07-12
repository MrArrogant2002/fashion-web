const ITEMS = [
  "Natural fibres",
  "Small batches",
  "Made to last",
  "Carbon-neutral shipping",
  "Designed in-house",
];

export function Marquee() {
  // Duplicated track so the loop is seamless at -50% translate.
  const track = [...ITEMS, ...ITEMS];
  return (
    <div className="overflow-hidden border-y border-line bg-paper py-4">
      <div className="flex w-max animate-marquee gap-10 pr-10">
        {track.map((item, i) => (
          <div key={i} className="flex items-center gap-10">
            <span className="eyebrow whitespace-nowrap text-ink-soft">{item}</span>
            <span className="text-clay">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
