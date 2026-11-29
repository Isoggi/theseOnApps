import { formatDate } from "../../../shared/utils";
import type { AttendanceRecord } from "../types/attendance.type";

interface AttendanceTableProps {
  records: AttendanceRecord[];
  onEdit?: (record: AttendanceRecord) => void;
  onDelete?: (record: AttendanceRecord) => void;
  emptyMessage?: string;
}

const statusClassNames: Record<AttendanceRecord["status"], string> = {
  present: "bg-success-50 text-success-700",
  late: "bg-warning-50 text-warning-700",
  absent: "bg-danger-50 text-danger-700",
  leave: "bg-info-50 text-info-700",
};

function AttendanceTable({
  records,
  onEdit,
  onDelete,
  emptyMessage = "No attendance records found.",
}: AttendanceTableProps) {
  if (records.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border px-6 py-12 text-center">
        <p className="text-body-muted">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-195 border-collapse text-left text-sm">
        <thead className="bg-surface-muted text-xs uppercase tracking-wide text-content-muted">
          <tr>
            <th className="px-5 py-3 font-semibold">Employee</th>
            <th className="px-5 py-3 font-semibold">Department</th>
            <th className="px-5 py-3 font-semibold">Date</th>
            <th className="px-5 py-3 font-semibold">Time</th>
            <th className="px-5 py-3 font-semibold">Status</th>
            {(onEdit || onDelete) && (
              <th className="px-5 py-3 text-right font-semibold">Actions</th>
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {records.map((record) => (
            <tr
              key={record.id}
              className="transition-colors hover:bg-surface-muted/60"
            >
              <td className="px-5 py-4">
                <p className="font-semibold text-content">
                  {record.employeeName}
                </p>
                <p className="mt-1 text-xs text-content-muted">
                  {record.employeeId}
                </p>
              </td>
              <td className="px-5 py-4 text-content-muted">
                {record.department}
              </td>
              <td className="px-5 py-4 text-content-muted">
                {formatDate(record.date)}
              </td>
              <td className="px-5 py-4 text-content-muted">
                {record.checkIn || "--:--"}
                <span className="px-1.5 text-content-muted/70">-</span>
                {record.checkOut || "--:--"}
              </td>
              <td className="px-5 py-4">
                <span
                  className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${statusClassNames[record.status]}`}
                >
                  {record.status}
                </span>
              </td>
              {(onEdit || onDelete) && (
                <td className="px-5 py-4">
                  <div className="flex justify-end gap-2">
                    {onEdit && (
                      <button
                        type="button"
                        onClick={() => onEdit(record)}
                        className="rounded-md px-2.5 py-1.5 font-semibold text-primary-700 hover:bg-primary-50"
                        aria-label={`Edit ${record.employeeName}'s attendance`}
                      >
                        Edit
                      </button>
                    )}
                    {onDelete && (
                      <button
                        type="button"
                        onClick={() => onDelete(record)}
                        className="rounded-md px-2.5 py-1.5 font-semibold text-danger-700 hover:bg-danger-50"
                        aria-label={`Delete ${record.employeeName}'s attendance`}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export { AttendanceTable };
export type { AttendanceTableProps };
