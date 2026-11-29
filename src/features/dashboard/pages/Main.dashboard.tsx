import { useState } from "react";
import { Link } from "../../../shared/components/ui";
import { AttendanceTable, AttendanceTrend, SummaryCard } from "../components";
import {
  attendanceService,
  formatLocalDate,
} from "../services/attendance.service";

const MainDashboardPage = () => {
  const [records] = useState(() => attendanceService.getAll());
  const [todayDate] = useState(() => new Date());
  const today = formatLocalDate(todayDate);
  const todayRecords = records.filter((record) => record.date === today);
  const recentRecords = [...records]
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
    .slice(0, 5);
  const present = todayRecords.filter(
    (record) => record.status === "present",
  ).length;
  const late = todayRecords.filter((record) => record.status === "late").length;
  const absent = todayRecords.filter(
    (record) => record.status === "absent",
  ).length;
  const countedToday = todayRecords.filter(
    (record) => record.status !== "leave",
  ).length;
  const attendanceRate = countedToday
    ? `${Math.round(((present + late) / countedToday) * 100)}%`
    : "—";
  const uniqueEmployees = new Set(records.map((record) => record.employeeId))
    .size;

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-overline">Dashboard</p>
          <h1 className="text-heading-1 mt-2 text-content">Good morning</h1>
          <p className="mt-2 text-sm text-content-muted">
            Here is your team attendance overview for{" "}
            {new Intl.DateTimeFormat(undefined, {
              dateStyle: "full",
            }).format(todayDate)}
            .
          </p>
        </div>
        <Link
          href="/dashboard/attendance"
          displayText="Manage attendance"
          variant="primary"
          className="inline-flex w-fit items-center rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white no-underline hover:bg-primary-700"
        />
      </header>

      <section
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        aria-label="Today's attendance summary"
      >
        <SummaryCard
          label="Present on time"
          value={present}
          detail={`${uniqueEmployees} employees in recent records`}
          accent="success"
        />
        <SummaryCard
          label="Arrived late"
          value={late}
          detail="Attendance marked late today"
          accent="warning"
        />
        <SummaryCard
          label="Absent"
          value={absent}
          detail="Requires follow-up"
          accent="danger"
        />
        <SummaryCard
          label="Attendance rate"
          value={attendanceRate}
          detail={`${todayRecords.length} records logged today`}
          accent="primary"
        />
      </section>

      <AttendanceTrend records={records} />

      <section
        className="card p-5! sm:p-6!"
        aria-labelledby="recent-attendance-heading"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              id="recent-attendance-heading"
              className="text-heading-3 text-content"
            >
              Recent attendance
            </h2>
            <p className="mt-1 text-sm text-content-muted">
              Latest updates from your team
            </p>
          </div>
          <Link
            href="/dashboard/attendance"
            displayText="View all"
            variant="primary"
            className="text-sm font-semibold"
          />
        </div>
        <AttendanceTable records={recentRecords} />
      </section>
    </div>
  );
};

export { MainDashboardPage };
