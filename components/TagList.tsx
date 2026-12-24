type Props = { items: string[]; label: string };

export function TagList({ items, label }: Props) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded bg-neutral-100 px-2 py-0.5 text-sm text-neutral-700">
          {item}
        </li>
      ))}
    </ul>
  );
}
