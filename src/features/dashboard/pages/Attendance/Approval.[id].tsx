import { useState } from "react";
import { useParams } from "react-router";
import { Link } from "../../../../shared/components/ui";
import { AttendanceApproval } from "../../components/AttendanceApproval.component";
import { attendanceService } from "../../services/attendance.service";
import type { AttendanceApprovalStatus } from "../../types/attendance.type";

function ApprovalAttendance() {
  const { id } = useParams<{ id: string }>();
  const [record, setRecord] = useState(() =>
    attendanceService.getById(id ?? ""),
  );

  if (!record) {
    return (
      <div className="mx-auto w-full max-w-3xl">
        <section className="card text-center">
          <p className="text-overline">Attendance approval</p>
          <h1 className="text-heading-1 mt-2 text-content">Record not found</h1>
          <p className="text-body-muted mt-3">
            The attendance record may have been deleted or the URL is incorrect.
          </p>
          <Link
            href="/dashboard/attendance"
            displayText="Back to attendance"
            variant="primary"
            className="mt-6 inline-flex"
          />
        </section>
      </div>
    );
  }

  const handleDecision = (
    approvalStatus: AttendanceApprovalStatus,
    approvedAt: string,
  ) => {
    const updatedRecord = {
      ...record,
      approvalStatus,
      approvedAt,
    };
    attendanceService.update(updatedRecord);
    setRecord(updatedRecord);
  };

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <header>
        <p className="text-overline">Dashboard / Attendance</p>
        <h1 className="text-heading-1 mt-2 text-content">Approval</h1>
        <p className="mt-2 text-sm text-content-muted">
          Review and decide on this attendance request.
        </p>
      </header>
      <AttendanceApproval record={record} onDecision={handleDecision} />
    </div>
  );
}

export { ApprovalAttendance };
