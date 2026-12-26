export function SpecTable({
  rows,
}: {
  rows: { label: string; value: string }[];
}) {
  return (
    <dl className="spec-table">
      {rows.map((row) => (
        <div key={row.label}>
          <dt>{row.label}</dt>
          <dd>{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
