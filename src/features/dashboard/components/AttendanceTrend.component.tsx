import { useState } from "react";
import type { AttendanceRecord } from "../types/attendance.type";

interface AttendanceTrendProps {
  records: AttendanceRecord[];
}

function getWeekDays(): Array<{ key: string; label: string }> {
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    const key = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0"),
    ].join("-");
    const label = new Intl.DateTimeFormat(undefined, {
      weekday: "short",
    }).format(date);
    return { key, label };
  });
}

function AttendanceTrend({ records }: AttendanceTrendProps) {
  const [weekDays] = useState(getWeekDays);
  const days = weekDays.map(({ key, label }) => {
    const dayRecords = records.filter((record) => record.date === key);
    const onTime = dayRecords.filter(
      (record) => record.status === "present",
    ).length;
    const late = dayRecords.filter((record) => record.status === "late").length;
    const total = dayRecords.length;

    return {
      label,
      onTime,
      late,
      total,
    };
  });
  const maxTotal = Math.max(...days.map((day) => day.total), 1);

  return (
    <section
      className="card p-5! sm:p-6!"
      aria-labelledby="attendance-trend-heading"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2
            id="attendance-trend-heading"
            className="text-heading-3 text-content"
          >
            Attendance activity
          </h2>
          <p className="mt-1 text-sm text-content-muted">
            Daily records for the last seven days
          </p>
        </div>
        <div className="flex gap-4 text-xs text-content-muted">
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-primary-500" />
            On time
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-warning-500" />
            Late
          </span>
        </div>
      </div>

      <div
        className="mt-7 grid grid-cols-7 gap-3"
        role="img"
        aria-label="Attendance records by day"
      >
        {days.map((day) => {
          const onTimeHeight = (day.onTime / maxTotal) * 100;
          const lateHeight = (day.late / maxTotal) * 100;
          return (
            <div
              key={day.label}
              className="flex min-w-0 flex-col items-center gap-2"
            >
              <span className="text-xs font-medium text-content-muted">
                {day.total}
              </span>
              <div className="flex h-32 w-full max-w-10 items-end overflow-hidden rounded-t-md bg-surface-muted">
                <div className="flex h-full w-full flex-col justify-end">
                  <div
                    className="w-full rounded-t-sm bg-warning-500"
                    style={{ height: `${lateHeight}%` }}
                  />
                  <div
                    className="w-full bg-primary-500"
                    style={{ height: `${onTimeHeight}%` }}
                  />
                  {day.total === 0 && <div className="h-1 w-full" />}
                </div>
              </div>
              <span className="text-xs text-content-muted">{day.label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export { AttendanceTrend };
