export default function Marquee({ items }: { items: string[] }) {
  const row = (hidden?: boolean) => (
    <ul className="mq-row" aria-hidden={hidden || undefined}>
      {items.map((t) => <li key={t} className="glass">{t}</li>)}
    </ul>
  );
  return <div className="marquee" aria-label="Things groups use Nesting for">{row()}{row(true)}</div>;
}
