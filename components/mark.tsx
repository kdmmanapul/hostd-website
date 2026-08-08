export function Mark({ light = false }: { light?: boolean }) {
  return (
    <span className={`mark ${light ? "mark-light" : ""}`} aria-hidden="true">
      <i />
      <i />
    </span>
  );
}
