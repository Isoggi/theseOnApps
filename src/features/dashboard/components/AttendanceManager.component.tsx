import { useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { Button, Heading2 } from "../../../shared/components/ui";
import {
  attendanceService,
  formatLocalDate,
} from "../services/attendance.service";
import type {
  AttendanceRecord,
  AttendanceStatus,
} from "../types/attendance.type";
import { AttendanceTable } from "./AttendanceTable.component";

interface AttendanceManagerProps {
  records: AttendanceRecord[];
  onRecordsChange: (records: AttendanceRecord[]) => void;
}

interface AttendanceFormState {
  employeeId: string;
  employeeName: string;
  department: string;
  date: string;
  checkIn: string;
  checkOut: string;
  status: AttendanceStatus;
  notes: string;
}

const emptyForm = (): AttendanceFormState => ({
  employeeId: "",
  employeeName: "",
  department: "",
  date: formatLocalDate(new Date()),
  checkIn: "",
  checkOut: "",
  status: "present",
  notes: "",
});

const fieldClassName =
  "mt-1.5 w-full rounded-lg border border-border bg-[var(--surface-raised)] px-3 py-2.5 text-sm text-content placeholder:text-content-muted focus:border-primary-500";

function AttendanceManager({
  records,
  onRecordsChange,
}: AttendanceManagerProps) {
  const navigate = useNavigate();
  const [form, setForm] = useState<AttendanceFormState>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<AttendanceStatus | "all">(
    "all",
  );

  const filteredRecords = useMemo(() => {
    const query = search.trim().toLowerCase();
    return records
      .filter(
        (record) => statusFilter === "all" || record.status === statusFilter,
      )
      .filter(
        (record) =>
          !query ||
          record.employeeName.toLowerCase().includes(query) ||
          record.employeeId.toLowerCase().includes(query) ||
          record.department.toLowerCase().includes(query),
      )
      .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  }, [records, search, statusFilter]);

  const saveRecords = (nextRecords: AttendanceRecord[]) => {
    attendanceService.saveAll(nextRecords);
    onRecordsChange(nextRecords);
  };

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextRecords = editingId
      ? records.map((record) =>
          record.id === editingId ? { ...form, id: editingId } : record,
        )
      : [{ ...form, id: attendanceService.createId() }, ...records];

    saveRecords(nextRecords);
    setForm(emptyForm());
    setEditingId(null);
    setFormOpen(false);
  };

  const handleEdit = (record: AttendanceRecord) => {
    const { id, ...values } = record;
    setEditingId(id);
    setForm(values);
    setFormOpen(true);
  };

  const handleDelete = (record: AttendanceRecord) => {
    if (!window.confirm(`Delete attendance for ${record.employeeName}?`))
      return;
    saveRecords(records.filter((item) => item.id !== record.id));
    if (editingId === record.id) {
      setEditingId(null);
      setForm(emptyForm());
      setFormOpen(false);
    }
  };

  const cancelForm = () => {
    setEditingId(null);
    setForm(emptyForm());
    setFormOpen(false);
  };

  return (
    <section
      className="card p-5! sm:p-6!"
      aria-label="Attendance record management"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Heading2
            title="Attendance records"
            className="text-heading-2 text-content"
          />
          <p className="mt-1 text-sm text-content-muted">
            Add, update, and review employee attendance.
          </p>
        </div>
        <Button
          type="button"
          onClick={() => {
            setEditingId(null);
            setForm(emptyForm());
            setFormOpen((isOpen) => !isOpen);
          }}
        >
          {formOpen && !editingId ? "Close form" : "Add attendance"}
        </Button>
      </div>

      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="mt-5 rounded-xl border border-border bg-surface-muted p-4 sm:p-5"
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className="text-label">
              {editingId ? "Edit record" : "New attendance record"}
            </h3>
            <button
              type="button"
              onClick={cancelForm}
              className="text-sm font-medium text-content-muted hover:text-content"
            >
              Cancel
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <label className="text-sm font-medium text-content">
              Employee ID
              <input
                className={fieldClassName}
                value={form.employeeId}
                onChange={(event) =>
                  setForm({ ...form, employeeId: event.target.value })
                }
                required
                maxLength={24}
                placeholder="EMP-1234"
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
                maxLength={80}
                placeholder="Employee name"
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
                maxLength={60}
                placeholder="Department"
              />
            </label>
            <label className="text-sm font-medium text-content">
              Date
              <input
                className={fieldClassName}
                type="date"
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
                className={fieldClassName}
                type="time"
                value={form.checkIn}
                onChange={(event) =>
                  setForm({ ...form, checkIn: event.target.value })
                }
              />
            </label>
            <label className="text-sm font-medium text-content">
              Check out
              <input
                className={fieldClassName}
                type="time"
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
            <label className="text-sm font-medium text-content sm:col-span-2 lg:col-span-4">
              Notes
              <input
                className={fieldClassName}
                value={form.notes}
                onChange={(event) =>
                  setForm({ ...form, notes: event.target.value })
                }
                maxLength={200}
                placeholder="Optional note"
              />
            </label>
          </div>
          <div className="mt-4 flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={cancelForm}>
              Cancel
            </Button>
            <Button type="submit">
              {editingId ? "Save changes" : "Create record"}
            </Button>
          </div>
        </form>
      )}

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <label className="flex-1 text-sm font-medium text-content">
          <span className="sr-only">Search records</span>
          <input
            className={fieldClassName.replace("mt-1.5 ", "")}
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by name, ID, or department"
          />
        </label>
        <label className="text-sm font-medium text-content">
          <span className="sr-only">Filter by status</span>
          <select
            className={fieldClassName.replace("mt-1.5 ", "")}
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value as AttendanceStatus | "all")
            }
          >
            <option value="all">All statuses</option>
            <option value="present">Present</option>
            <option value="late">Late</option>
            <option value="absent">Absent</option>
            <option value="leave">Leave</option>
          </select>
        </label>
      </div>

      <div className="mt-4">
        <AttendanceTable
          records={filteredRecords}
          onEdit={handleEdit}
          onEditPage={(record) =>
            navigate(`/dashboard/attendance/edit/${record.id}`)
          }
          onApproval={(record) =>
            navigate(`/dashboard/attendance/approval/${record.id}`)
          }
          onDelete={handleDelete}
          emptyMessage="No records match your search."
        />
      </div>
    </section>
  );
}

export { AttendanceManager };
