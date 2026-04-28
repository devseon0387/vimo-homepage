export function CornerMarks() {
  const Mark = ({ className }: { className: string }) => (
    <span
      className={`absolute w-4 h-4 ${className}`}
      aria-hidden
    >
      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current" />
      <span className="absolute top-1/2 left-0 w-full h-px -translate-y-1/2 bg-current" />
    </span>
  );
  return (
    <>
      <Mark className="-top-2 -left-2 text-[#0a0a0a]/40" />
      <Mark className="-top-2 -right-2 text-[#0a0a0a]/40" />
      <Mark className="-bottom-2 -left-2 text-[#0a0a0a]/40" />
      <Mark className="-bottom-2 -right-2 text-[#0a0a0a]/40" />
    </>
  );
}
