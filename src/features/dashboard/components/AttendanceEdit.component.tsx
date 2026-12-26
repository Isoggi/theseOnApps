import { useState, type FormEvent } from "react";
import { Button } from "../../../shared/components/ui";
import type {
  AttendanceRecord,
  AttendanceStatus,
} from "../types/attendance.type";

interface AttendanceEditProps {
  record: AttendanceRecord;
  onSave: (record: AttendanceRecord) => void;
  onCancel: () => void;
}

const fieldClassName =
  "mt-1.5 w-full rounded-lg border border-border bg-[var(--surface-raised)] px-3 py-2.5 text-sm text-content";

function AttendanceEdit({
  record,
  onSave,
  onCancel,
}: AttendanceEditProps) {
  const [form, setForm] = useState(record);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSave(form);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="card !p-5 sm:!p-6"
      aria-label="Edit attendance record"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-content">
          Employee ID
          <input
            className={fieldClassName}
            value={form.employeeId}
            onChange={(event) =>
              setForm({ ...form, employeeId: event.target.value })
            }
            required
          />
        </label>
        <label className="text-sm font-medium text-content">
          Employee name
          <input
            className={fieldClassName}
            value={form.employeeName}
            onChange={(event) =>
              setForm({ ...form, employeeName: event.target.value })
            }
            required
          />
        </label>
        <label className="text-sm font-medium text-content">
          Department
          <input
            className={fieldClassName}
            value={form.department}
            onChange={(event) =>
              setForm({ ...form, department: event.target.value })
            }
            required
          />
        </label>
        <label className="text-sm font-medium text-content">
          Date
          <input
            type="date"
            className={fieldClassName}
            value={form.date}
            onChange={(event) =>
              setForm({ ...form, date: event.target.value })
            }
            required
          />
        </label>
        <label className="text-sm font-medium text-content">
          Check in
          <input
            type="time"
            className={fieldClassName}
            value={form.checkIn}
            onChange={(event) =>
              setForm({ ...form, checkIn: event.target.value })
            }
          />
        </label>
        <label className="text-sm font-medium text-content">
          Check out
          <input
            type="time"
            className={fieldClassName}
            value={form.checkOut}
            onChange={(event) =>
              setForm({ ...form, checkOut: event.target.value })
            }
          />
        </label>
        <label className="text-sm font-medium text-content">
          Status
          <select
            className={fieldClassName}
            value={form.status}
            onChange={(event) =>
              setForm({
                ...form,
                status: event.target.value as AttendanceStatus,
              })
            }
          >
            <option value="present">Present</option>
            <option value="late">Late</option>
            <option value="absent">Absent</option>
            <option value="leave">Leave</option>
          </select>
        </label>
        <label className="text-sm font-medium text-content sm:col-span-2">
          Notes
          <textarea
            className={`${fieldClassName} min-h-24 resize-y`}
            value={form.notes}
            onChange={(event) =>
              setForm({ ...form, notes: event.target.value })
            }
          />
        </label>
      </div>

      <div className="mt-6 flex justify-end gap-3">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Save changes</Button>
      </div>
    </form>
  );
}

export { AttendanceEdit };
