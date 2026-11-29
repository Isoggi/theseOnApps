type AttendanceStatus = "present" | "late" | "absent" | "leave";

interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  date: string;
  checkIn: string;
  checkOut: string;
  status: AttendanceStatus;
  notes: string;
}

export type { AttendanceRecord, AttendanceStatus };
