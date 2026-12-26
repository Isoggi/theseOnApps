import { useParams, useNavigate } from "react-router";
import { Link } from "../../../../shared/components/ui";
import { AttendanceEdit } from "../../components/AttendanceEdit.component";
import { attendanceService } from "../../services/attendance.service";
import type { AttendanceRecord } from "../../types/attendance.type";

function EditAttendance() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const record = attendanceService.getById(id ?? "");

  if (!record) {
    return (
      <div className="mx-auto w-full max-w-3xl">
        <section className="card text-center">
          <p className="text-overline">Attendance edit</p>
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

  const handleSave = (updatedRecord: AttendanceRecord) => {
    attendanceService.update(updatedRecord);
    navigate("/dashboard/attendance");
  };

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <header>
        <p className="text-overline">Dashboard / Attendance</p>
        <h1 className="text-heading-1 mt-2 text-content">Edit attendance</h1>
        <p className="mt-2 text-sm text-content-muted">
          Update the selected attendance record.
        </p>
      </header>
      <AttendanceEdit
        key={record.id}
        record={record}
        onSave={handleSave}
        onCancel={() => navigate("/dashboard/attendance")}
      />
    </div>
  );
}

export { EditAttendance };
