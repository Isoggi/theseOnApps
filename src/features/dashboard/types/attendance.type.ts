type AttendanceStatus = "present" | "late" | "absent" | "leave";
type AttendanceApprovalStatus = "pending" | "approved" | "rejected";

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
  approvalStatus?: AttendanceApprovalStatus;
  approvedAt?: string;
}

export type {
  AttendanceRecord,
  AttendanceStatus,
  AttendanceApprovalStatus,
};
