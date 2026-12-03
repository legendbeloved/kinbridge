"use client";

import { useState, useEffect } from "react";
import { useToast } from "@/lib/toast-store";
import { useAuth } from "@/lib/auth-context";

type AtRiskStudent = {
  id: string;
  name: string;
  section: string;
  attendance: number;
  failingSubjects: string[];
  feeOverdue: boolean;
  reason: string;
};

type ChartData = {
  subject: string;
  term1: number;
  term2: number;
  highlighted?: boolean;
  reason?: string;
};

export function AdminAnalytics({ onGenerateReport, studentId }: { onGenerateReport?: () => void; studentId?: string }) {
  const [atRiskStudents, setAtRiskStudents] = useState<AtRiskStudent[]>([]);
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [loading, setLoading] = useState(false);
  const { session } = useAuth();
  const toast = useToast();

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        if (session?.role === "super_admin") {
          setAtRiskStudents([
            {
              id: "s1",
              name: "Aisha Rahman",
              section: "Grade 8-A",
              attendance: 78,
              failingSubjects: ["Mathematics"],
              feeOverdue: false,
              reason: "Attendance below 85% (78%) - may need intervention"
            },
            {
              id: "s2",
              name: "Zainab Rahman",
              section: "Grade 6-A",
              attendance: 82,
              failingSubjects: [],
              feeOverdue: true,
              reason: "Fee overdue (₹4,200) and attendance at 82%"
            },
            {
              id: "s3",
              name: "Rhea Sharma",
              section: "Grade 9-A",
              attendance: 91,
              failingSubjects: [],
              feeOverdue: false,
              reason: "Top performer - monitor for advanced placement"
            }
          ]);
        } else if (session?.role === "school_admin") {
          setAtRiskStudents([
            {
              id: "s1",
              name: "Aisha Rahman",
              section: "Grade 8-A",
              attendance: 78,
              failingSubjects: ["Mathematics"],
              feeOverdue: false,
              reason: "Attendance below 85% (78%) - may need intervention"
            }
          ]);
        } else if (session?.role === "teacher" && studentId) {
          setAtRiskStudents([
            {
              id: studentId,
              name: "Student " + studentId.substring(0, 3),
              section: "Grade 7-A",
              attendance: 72,
              failingSubjects: ["Mathematics", "Science"],
              feeOverdue: false,
              reason: "Attendance 72%, failing Mathematics and Science - schedule PTM"
            }
          ]);
        }
        setLoading(false);
      } catch (error) {
        console.error("Failed to load analytics data:", error);
        toast.show("Failed to load analytics data");
        setLoading(false);
      }
    };
    loadData();
  }, [session, studentId, toast]);

  useEffect(() => {
    const loadCharts = async () => {
      setLoading(true);
      try {
        const sampleData: ChartData[] = [
          { subject: "Mathematics", term1: 68, term2: 75, highlighted: true, reason: "+7% improvement" },
          { subject: "Science", term1: 72, term2: 69 },
          { subject: "English", term1: 80, term2: 83 },
          { subject: "Social Studies", term1: 75, term2: 78 },
          { subject: "History", term1: 65, term2: 67 },
        ];
        setChartData(sampleData);
        setLoading(false);
      } catch (error) {
        console.error("Failed to load chart data:", error);
        setLoading(false);
      }
    };
    loadCharts();
  }, []);

  const handleGenerateReport = () => {
    if (onGenerateReport) {
      onGenerateReport();
    } else {
      toast.show("Report generation requested");
    }
  };

  if (loading) {
    return (
      <div className="glass-panel p-6 text-center">
        <div className="mx-auto mb-3 h-10 w-10 rounded-full border-2 border-bridgewater/20 dark:border-mist/20">
          <div className="h-full w-full rounded-full bg-bridgewater/5 dark:bg-mist/5" />
        </div>
        <p className="font-display font-medium text-lg">Loading analytics...</p>
      </div>
    );
  }

  if (atRiskStudents.length === 0 && chartData.length === 0) {
    return (
      <div className="glass-panel p-6 text-center">
        <p className="font-display font-medium text-lg mt-4">No at-risk students or chart data</p>
        <p className="text-ink/60 dark:text-mist/60 mt-2">All students are performing well with no attendance or fee concerns.</p>
        <button onClick={handleGenerateReport} className="mt-4 inline-flex h-10 px-4 rounded-md border border-bridgewater text-bridgewater text-sm font-medium hover:bg-bridgewater/5 transition-colors">
          Generate AI Report
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* At-risk students ranked list */}
      <div>
        <h2 className="font-display text-lg font-medium mb-3">Needs Attention</h2>
        <p className="text-ink/60 dark:text-mist/60 mb-3">
          Ranked list of students flagged for attendance &lt; 85%, failing subjects, or fee overdue.
        </p>
        <div className="space-y-2 max-h-[20rem] overflow-y-auto">
          {atRiskStudents.map((student) => (
            <div key={student.id} className="glass-panel p-3.5 rounded-lg border border-bridgewater/15 dark:border-mist/10">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-medium text-bridgewater dark:text-bridgewaterDark">{student.name} · {student.section}</h3>
                  <p className="text-xs text-bridgewater/70 dark:text-mist/60">
                    Attendance: {student.attendance}%
                  </p>
                  {student.failingSubjects.length > 0 && (
                    <p className="text-xs text-bridgewater/70 dark:text-mist/60 mt-1">
                      Failing: {student.failingSubjects.join(", ")}
                    </p>
                  )}
                  {student.feeOverdue && (
                    <p className="text-xs text-ember mt-1">
                      Fee overdue
                    </p>
                  )}
                </div>
                <p className="text-xs text-bridgewater/70 dark:text-mist/60 sm:max-w-[16rem] sm:text-right">
                  {student.reason}
                </p>
              </div>
            </div>
          ))}
        </div>
        {atRiskStudents.length === 0 && (
          <p className="text-bridgewater/60 dark:text-mist/60">No students need attention at this time.</p>
        )}
      </div>

      {/* Subject comparison charts */}
      {chartData.length > 0 && (
        <div>
          <h2 className="font-display text-lg font-medium mb-3">Subject Performance Trends</h2>
          <p className="text-sm text-ink/60 dark:text-mist/60 mb-3">
            Every chart has a text summary line above it — never rely on colored bars alone.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {chartData.map((chart, index) => (
              <div key={index} className="glass-panel p-3.5 rounded-lg border border-ink/10 dark:border-mist/10">
                <p className="font-medium text-bridgewater dark:text-bridgewaterDark mb-1">
                  {chart.subject} {chart.highlighted ? (
                    <span className="text-sage">+{chart.term2 - chart.term1}%</span>
                  ) : (
                    ""
                  )}
                </p>
                <p className="text-xs text-ink/60 dark:text-mist/60 mb-2">
                  Term 1: {chart.term1}% · Term 2: {chart.term2}%
                </p>
                <div className="h-4 rounded-full bg-bridgewater/10 dark:bg-mist/20 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ease-out ${chart.highlighted ? "bg-bridgewater" : "bg-bridgewater/40"}`}
                    style={{ width: `${chart.term2}%` }}
                  />
                </div>
                <p className="text-xs text-ink/60 dark:text-mist/60 mt-1.5">
                  {chart.term1}% → {chart.term2}% {chart.term2 > chart.term1 ? "↑" : chart.term2 < chart.term1 ? "↓" : "→"}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
