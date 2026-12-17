import { STATUS_LABELS, TODAY } from "../utils/constants.js";
import { formatDue, isOverdue, ownerNames } from "../utils/jobs.js";

function JobRow({ item }) {
  const done = item.status === "done";
  const urgent = item.priority === "urgent" && !done;
  const dueLabel = item.due === TODAY ? "Today" : formatDue(item.due);
  const dueClass = `due ${isOverdue(item) ? "is-overdue" : ""}`;

  return (
    <details className="border-b border-rule">
      <summary className="cursor-pointer list-none py-3 [&::-webkit-details-marker]:hidden">
        <div className="grid items-center gap-1 md:grid-cols-[minmax(0,1fr)_140px_180px_80px] md:gap-4">
          <div className="min-w-0">
            <p className={done ? "text-faint line-through" : "text-ink"}>
              {urgent ? <span className="priority urgent mr-2">Urgent</span> : null}
              {item.title}
            </p>
            <p className="text-ink-soft">{item.client}</p>
          </div>
          <div className="flex items-center justify-between gap-3 md:contents">
            <span className={`status-mark ${item.status}`}>
              {STATUS_LABELS[item.status]}
            </span>
            <span className={`${dueClass} md:hidden`}>{dueLabel}</span>
          </div>
          <span className="text-ink-soft">{ownerNames(item)}</span>
          <span className={`${dueClass} hidden text-right md:block`}>{dueLabel}</span>
        </div>
      </summary>
      <div className="flex flex-wrap gap-x-6 gap-y-1 pb-3 text-[12px] text-ink-soft">
        <span className="font-mono text-[11px] text-faint">{item.id}</span>
        <span>{item.brand}</span>
        <span>{item.type}</span>
        <span className={`priority ${item.priority}`}>{item.priority}</span>
      </div>
    </details>
  );
}

export function JobList({ items }) {
  return (
    <div className="mt-2">
      {items.map((item) => (
        <JobRow key={item.id} item={item} />
      ))}
    </div>
  );
}
