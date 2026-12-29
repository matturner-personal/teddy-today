interface SegmentsProps<Id extends string> {
  label: string;
  options: { id: Id; label: string }[];
  current: Id;
  onSelect: (id: Id) => void;
}

/** A small switch for the parts of one page. */
export function Segments<Id extends string>({ label, options, current, onSelect }: SegmentsProps<Id>) {
  return (
    <div className="segments" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={option.id === current}
          onClick={() => onSelect(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
