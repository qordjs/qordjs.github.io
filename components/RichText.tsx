/** `백틱`으로 감싼 구간을 코드로 표시한다. */
export function RichText({ text }: { text: string }) {
  return text.split('`').map((part, index) =>
    index % 2 === 1 ? (
      <code key={index} className="rounded bg-soft px-1.5 py-0.5 text-[0.9em] text-ink">
        {part}
      </code>
    ) : (
      part
    ),
  );
}
