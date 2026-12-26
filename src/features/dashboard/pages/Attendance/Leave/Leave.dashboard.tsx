import { useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { Link } from "../../../../../shared/components/ui";
import { AttendanceTable } from "../../../components";
import { attendanceService } from "../../../services/attendance.service";
import type {
  AttendanceApprovalStatus,
  AttendanceRecord,
} from "../../../types/attendance.type";

type ApprovalFilter = AttendanceApprovalStatus | "all";

const approvalClassNames: Record<AttendanceApprovalStatus, string> = {
  pending: "bg-warning-50 text-warning-700",
  approved: "bg-success-50 text-success-700",
  rejected: "bg-danger-50 text-danger-700",
};

const fieldClassName =
  "w-full rounded-lg border border-border bg-[var(--surface-raised)] px-3 py-2.5 text-sm text-content placeholder:text-content-muted focus:border-primary-500";

function getApprovalStatus(
  record: AttendanceRecord,
): AttendanceApprovalStatus {
  return record.approvalStatus ?? "pending";
}

const LeavePage = () => {
  const navigate = useNavigate();
  const [records] = useState(() => attendanceService.getAll());
  const [search, setSearch] = useState("");
  const [approvalFilter, setApprovalFilter] =
    useState<ApprovalFilter>("all");

  const leaveRecords = useMemo(
    () => records.filter((record) => record.status === "leave"),
    [records],
  );

  const filteredRecords = useMemo(() => {
    const query = search.trim().toLowerCase();
    return leaveRecords
      .filter(
        (record) =>
          approvalFilter === "all" ||
          getApprovalStatus(record) === approvalFilter,
      )
      .filter(
        (record) =>
          !query ||
          record.employeeName.toLowerCase().includes(query) ||
          record.employeeId.toLowerCase().includes(query) ||
          record.department.toLowerCase().includes(query) ||
          record.notes.toLowerCase().includes(query),
      )
      .sort(
        (a, b) =>
          b.date.localeCompare(a.date) || b.id.localeCompare(a.id),
      );
  }, [approvalFilter, leaveRecords, search]);

  const pendingCount = leaveRecords.filter(
    (record) => getApprovalStatus(record) === "pending",
  ).length;
  const approvedCount = leaveRecords.filter(
    (record) => getApprovalStatus(record) === "approved",
  ).length;
  const rejectedCount = leaveRecords.filter(
    (record) => getApprovalStatus(record) === "rejected",
  ).length;

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-overline">Dashboard / Attendance</p>
          <h1 className="text-heading-1 mt-2 text-content">Leave requests</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-content-muted">
            Review employee leave requests and open each request to approve or
            reject it.
          </p>
        </div>
        <Link
          href="/dashboard/attendance"
          displayText="Manage attendance"
          variant="primary"
          className="inline-flex w-fit"
        />
      </header>

      <section
        className="grid gap-4 sm:grid-cols-3"
        aria-label="Leave request summary"
      >
        {(
          [
            ["Pending", pendingCount, "pending"],
            ["Approved", approvedCount, "approved"],
            ["Rejected", rejectedCount, "rejected"],
          ] as const
        ).map(([label, count, status]) => (
          <article key={label} className="card p-5!">
            <p className="text-sm font-medium text-content-muted">{label}</p>
            <div className="mt-3 flex items-end justify-between gap-3">
              <p className="text-3xl font-bold tracking-tight text-content">
                {count}
              </p>
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-semibold ${approvalClassNames[status]}`}
              >
                {label}
              </span>
            </div>
          </article>
        ))}
      </section>

      <section className="card p-5! sm:p-6!" aria-label="Leave request list">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-heading-2 text-content">Leave records</h2>
            <p className="mt-1 text-sm text-content-muted">
              Search and filter all leave requests.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <label>
              <span className="sr-only">Search leave requests</span>
              <input
                className={fieldClassName}
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search requests"
              />
            </label>
            <label>
              <span className="sr-only">Filter by approval status</span>
              <select
                className={fieldClassName}
                value={approvalFilter}
                onChange={(event) =>
                  setApprovalFilter(event.target.value as ApprovalFilter)
                }
              >
                <option value="all">All approvals</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </label>
          </div>
        </div>

        <div className="mt-5">
          <AttendanceTable
            records={filteredRecords}
            showApprovalStatus
            onApproval={(record) =>
              navigate(`/dashboard/attendance/approval/${record.id}`)
            }
            emptyMessage="No leave requests match your filters."
          />
        </div>
      </section>
    </div>
  );
};

export { LeavePage };