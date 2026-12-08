import type { SelectCardProps } from './types';

const SelectCard = ({ data, onSelect, selectedId }: SelectCardProps) => {
  return (
    <button
      type="button"
      onClick={() => onSelect?.(data)}
      className={`max-w-60 group overflow-hidden rounded-xl border text-left transition-all cursor-pointer
        ${
          selectedId === data.id
            ? 'border-primary/50 ring-2 ring-primary/25'
            : 'border-border hover:border-primary/50'
        }`}
    >
      <div className="flex h-48 items-center justify-center bg-surface-muted p-5">
        <div className="h-full w-36 rounded-md bg-surface p-3 shadow-md transition-transform group-hover:-translate-y-1">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-bold text-foreground">{data.name}</span>
            <span className="text-[9px] text-muted">PDF</span>
          </div>

          <div className="mb-3 h-1 w-10 rounded bg-border" />

          <div className="space-y-2">
            {data.preview.map((item, index) => (
              <div key={index}>
                <div className="mb-1 text-[7px] font-semibold text-muted">{item}</div>
                <div className="h-1 w-full rounded bg-surface-muted" />
                <div className="mt-1 h-1 w-4/5 rounded bg-surface-muted" />
              </div>
            ))}
          </div>

          <div className="mt-4 h-5 rounded bg-surface-muted" />
        </div>
      </div>

      <div className="p-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm font-semibold text-foreground">{data.name}</span>
          <span className="rounded-md bg-surface-muted px-2 py-1 text-[10px] text-muted">
            {data.category}
          </span>
        </div>

        <p className="text-xs leading-relaxed text-muted">{data.description}</p>
      </div>
    </button>
  );
};

export default SelectCard;
