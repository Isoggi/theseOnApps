import { useState } from "react";
import { attendanceService } from "../services/attendance.service";
import { AttendanceManager } from "../components/AttendanceManager.component";

const AttendancePage = () => {
  const [records, setRecords] = useState(() => attendanceService.getAll());

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      <header>
        <p className="text-overline">Dashboard / Attendance</p>
        <h1 className="text-heading-1 mt-2 text-content">Attendance</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-content-muted">
          Manage daily attendance records. Changes are saved in this browser.
        </p>
      </header>
      <AttendanceManager records={records} onRecordsChange={setRecords} />
    </div>
  );
};

export { AttendancePage };
