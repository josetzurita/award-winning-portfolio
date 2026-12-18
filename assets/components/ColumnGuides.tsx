/** Hairline guides on the page's own grid. Give the parent `position: relative`. */
export default function ColumnGuides({ columns = 6 }: { columns?: number }) {
  return (
    <div aria-hidden className="page-grid column-guides">
      {Array.from({ length: columns }, (_, i) => (
        <div key={i} />
      ))}
    </div>
  );
}
