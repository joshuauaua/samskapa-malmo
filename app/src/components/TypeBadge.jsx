export default function TypeBadge({ type }) {
  return <span className={`badge badge-${type.toLowerCase()}`}>{type}</span>;
}
