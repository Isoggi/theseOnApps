interface SummaryCardProps {
  label: string;
  value: string | number;
  detail: string;
  accent: "primary" | "success" | "warning" | "danger";
}

const accentClasses = {
  primary: "bg-primary-50 text-primary-700",
  success: "bg-success-50 text-success-700",
  warning: "bg-warning-50 text-warning-700",
  danger: "bg-danger-50 text-danger-700",
} as const;

function SummaryCard({ label, value, detail, accent }: SummaryCardProps) {
  return (
    <article className="card p-5!">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-content-muted">{label}</p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-content">
            {value}
          </p>
        </div>
        <span
          className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${accentClasses[accent]}`}
        >
          Today
        </span>
      </div>
      <p className="mt-3 text-xs text-content-muted">{detail}</p>
    </article>
  );
}

export { SummaryCard };
