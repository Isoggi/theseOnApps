import { Button } from "../../../shared/components/ui";
import type {
  AttendanceApprovalStatus,
  AttendanceRecord,
} from "../types/attendance.type";

interface AttendanceApprovalProps {
  record: AttendanceRecord;
  onDecision: (
    status: AttendanceApprovalStatus,
    approvedAt: string,
  ) => void;
}

const decisionClassNames: Record<
  AttendanceApprovalStatus,
  string
> = {
  pending: "bg-warning-50 text-warning-700",
  approved: "bg-success-50 text-success-700",
  rejected: "bg-danger-50 text-danger-700",
};

function AttendanceApproval({
  record,
  onDecision,
}: AttendanceApprovalProps) {
  const approvalStatus = record.approvalStatus ?? "pending";

  return (
    <article className="card !p-5 sm:!p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-overline">Attendance approval</p>
          <h2 className="text-heading-2 mt-2 text-content">
            {record.employeeName}
          </h2>
          <p className="mt-1 text-sm text-content-muted">
            {record.employeeId} · {record.department}
          </p>
        </div>
        <span
          className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold uppercase ${decisionClassNames[approvalStatus]}`}
        >
          {approvalStatus}
        </span>
      </div>

      <dl className="mt-6 grid gap-4 rounded-xl bg-surface-muted p-5 sm:grid-cols-2">
        <div>
          <dt className="text-caption">Attendance date</dt>
          <dd className="mt-1 text-label">{record.date}</dd>
        </div>
        <div>
          <dt className="text-caption">Status</dt>
          <dd className="mt-1 text-label capitalize">{record.status}</dd>
        </div>
        <div>
          <dt className="text-caption">Check in</dt>
          <dd className="mt-1 text-label">{record.checkIn || "--:--"}</dd>
        </div>
        <div>
          <dt className="text-caption">Check out</dt>
          <dd className="mt-1 text-label">{record.checkOut || "--:--"}</dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="text-caption">Notes</dt>
          <dd className="mt-1 text-sm text-content">
            {record.notes || "No notes provided."}
          </dd>
        </div>
      </dl>

      <div className="mt-6 flex flex-wrap justify-end gap-3">
        <Button
          type="button"
          variant="danger"
          onClick={() =>
            onDecision("rejected", new Date().toISOString())
          }
        >
          Reject
        </Button>
        <Button
          type="button"
          variant="success"
          onClick={() =>
            onDecision("approved", new Date().toISOString())
          }
        >
          Approve
        </Button>
      </div>
    </article>
  );
}

export { AttendanceApproval };
