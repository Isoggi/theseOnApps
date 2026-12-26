import type { AttendanceRecord } from "../types/attendance.type";

const STORAGE_KEY = "attendance-records";

function formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function dateDaysAgo(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return formatLocalDate(date);
}

function createDemoRecords(): AttendanceRecord[] {
  return [
    {
      id: "att-1001",
      employeeId: "EMP-1042",
      employeeName: "Ava Martinez",
      department: "Product",
      date: dateDaysAgo(0),
      checkIn: "08:42",
      checkOut: "17:32",
      status: "present",
      notes: "",
    },
    {
      id: "att-1002",
      employeeId: "EMP-1088",
      employeeName: "Noah Williams",
      department: "Engineering",
      date: dateDaysAgo(0),
      checkIn: "09:18",
      checkOut: "17:45",
      status: "late",
      notes: "Traffic delay",
    },
    {
      id: "att-1003",
      employeeId: "EMP-1120",
      employeeName: "Mia Chen",
      department: "Design",
      date: dateDaysAgo(0),
      checkIn: "",
      checkOut: "",
      status: "absent",
      notes: "",
    },
    {
      id: "att-1004",
      employeeId: "EMP-1091",
      employeeName: "Liam Johnson",
      department: "Engineering",
      date: dateDaysAgo(1),
      checkIn: "08:51",
      checkOut: "17:06",
      status: "present",
      notes: "",
    },
    {
      id: "att-1005",
      employeeId: "EMP-1033",
      employeeName: "Sofia Patel",
      department: "People",
      date: dateDaysAgo(1),
      checkIn: "",
      checkOut: "",
      status: "leave",
      notes: "Annual leave",
      approvalStatus: "pending",
    },
    {
      id: "att-1006",
      employeeId: "EMP-1042",
      employeeName: "Ava Martinez",
      department: "Product",
      date: dateDaysAgo(2),
      checkIn: "08:47",
      checkOut: "17:40",
      status: "present",
      notes: "",
    },
    {
      id: "att-1007",
      employeeId: "EMP-1088",
      employeeName: "Noah Williams",
      department: "Engineering",
      date: dateDaysAgo(2),
      checkIn: "09:11",
      checkOut: "17:31",
      status: "late",
      notes: "",
    },
    {
      id: "att-1008",
      employeeId: "EMP-1120",
      employeeName: "Mia Chen",
      department: "Design",
      date: dateDaysAgo(3),
      checkIn: "08:35",
      checkOut: "17:22",
      status: "present",
      notes: "",
    },
    {
      id: "att-1009",
      employeeId: "EMP-1033",
      employeeName: "Sofia Patel",
      department: "People",
      date: dateDaysAgo(4),
      checkIn: "08:58",
      checkOut: "17:14",
      status: "present",
      notes: "",
    },
  ];
}

function isAttendanceRecord(value: unknown): value is AttendanceRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<AttendanceRecord>;
  return (
    typeof record.id === "string" &&
    typeof record.employeeId === "string" &&
    typeof record.employeeName === "string" &&
    typeof record.department === "string" &&
    typeof record.date === "string" &&
    typeof record.checkIn === "string" &&
    typeof record.checkOut === "string" &&
    (record.status === "present" ||
      record.status === "late" ||
      record.status === "absent" ||
      record.status === "leave") &&
    typeof record.notes === "string" &&
    (record.approvalStatus === undefined ||
      record.approvalStatus === "pending" ||
      record.approvalStatus === "approved" ||
      record.approvalStatus === "rejected") &&
    (record.approvedAt === undefined || typeof record.approvedAt === "string")
  );
}

const attendanceService = {
  getAll(): AttendanceRecord[] {
    const storedRecords = localStorage.getItem(STORAGE_KEY);
    if (storedRecords === null) {
      const demoRecords = createDemoRecords();
      this.saveAll(demoRecords);
      return demoRecords;
    }

    const parsed: unknown = JSON.parse(storedRecords);
    if (!Array.isArray(parsed) || !parsed.every(isAttendanceRecord)) {
      throw new TypeError("Saved attendance data has an invalid format.");
    }
    return parsed;
  },

  saveAll(records: AttendanceRecord[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  },

  getById(id: string): AttendanceRecord | undefined {
    return this.getAll().find((record) => record.id === id);
  },

  update(record: AttendanceRecord): AttendanceRecord[] {
    const records = this.getAll();
    const nextRecords = records.map((item) =>
      item.id === record.id ? record : item,
    );
    this.saveAll(nextRecords);
    return nextRecords;
  },

  createId(): string {
    return `att-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  },
};

export { attendanceService, formatLocalDate };
