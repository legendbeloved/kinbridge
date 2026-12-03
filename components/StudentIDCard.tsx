"use client";

import { useRef } from "react";

type StudentIDCardProps = {
  studentName: string;
  admissionNo: string;
  className: string;
  dob: string;
  section?: string;
  bloodGroup?: string;
  schoolName?: string;
  onClose: () => void;
};

export function StudentIDCard({
  studentName,
  admissionNo,
  className,
  dob,
  section,
  bloodGroup = "B+",
  schoolName = "Kinbridge International School",
  onClose,
}: StudentIDCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    const printContent = cardRef.current?.innerHTML ?? "";
    const win = window.open("", "_blank", "width=400,height=300");
    if (!win) return;
    win.document.write(`
      <html><head><title>Student ID Card</title>
      <style>
        body { margin: 0; font-family: system-ui, sans-serif; display: flex; align-items: center; justify-content: center; min-height: 100vh; background: #f5f7fa; }
        .card { width: 340px; height: 214px; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.12); }
        @media print { body { background: none; } .card { box-shadow: none; } }
      </style>
      </head><body><div class="card">${printContent}</div></body></html>
    `);
    win.document.close();
    win.focus();
    win.print();
    win.close();
  };

  const initials = studentName
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-sm space-y-4 animate-scale-in">
        {/* Card */}
        <div
          ref={cardRef}
          className="w-full max-w-[340px] min-h-[214px] rounded-xl overflow-hidden shadow-glass mx-auto"
        >
          {/* Top band */}
          <div
            className="h-20 flex items-center justify-between gap-2 px-4 sm:px-5"
            style={{ background: "linear-gradient(135deg, #2A6F73 0%, #16202C 100%)" }}
          >
            <div className="min-w-0">
              <p className="text-white/60 text-[9px] uppercase tracking-widest">Student ID</p>
              <p className="text-white font-semibold text-sm leading-tight truncate">{schoolName}</p>
            </div>
            {/* GlassSeal placeholder */}
            <div
              className="w-10 h-10 shrink-0 rounded-full border border-white/30 flex items-center justify-center"
              style={{ background: "rgba(255,255,255,0.1)" }}
            >
              <span className="text-white text-xs font-bold">KB</span>
            </div>
          </div>

          {/* Body */}
          <div
            className="min-h-[134px] flex items-center gap-3 sm:gap-4 px-3.5 sm:px-5 py-3"
            style={{ background: "#EEF2F6" }}
          >
            {/* Avatar */}
            <div
              className="w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center shrink-0 text-white font-bold text-base sm:text-xl"
              style={{ background: "#2A6F73" }}
            >
              {initials}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="font-bold text-sm sm:text-base text-[#16202C] leading-tight truncate">{studentName}</p>
              <p className="text-[#2A6F73] text-xs font-medium mt-0.5 truncate">
                {className}{section ? ` — ${section}` : ""}
              </p>
              <div className="mt-2 grid grid-cols-2 gap-x-2 sm:gap-x-3 gap-y-0.5">
                {[
                  ["Adm. No.", admissionNo],
                  ["DOB", dob],
                  ["Blood", bloodGroup],
                ].map(([label, val]) => (
                  <div key={label} className="min-w-0">
                    <p className="text-[9px] text-[#16202C]/40 uppercase tracking-wide">{label}</p>
                    <p className="text-[11px] font-medium text-[#16202C] truncate">{val}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* QR placeholder */}
            <div
              className="w-11 h-11 sm:w-14 sm:h-14 shrink-0 rounded-md border-2 border-[#2A6F73]/30 flex items-center justify-center"
              style={{ background: "white" }}
            >
              <svg className="w-8 h-8 sm:w-10 sm:h-10 text-[#2A6F73]/30" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3 3h7v7H3V3zm1 1v5h5V4H4zm1 1h3v3H5V5zM3 14h7v7H3v-7zm1 1v5h5v-5H4zm1 1h3v3H5v-3zM14 3h7v7h-7V3zm1 1v5h5V4h-5zm1 1h3v3h-3V5zm-2 9h2v2h-2v-2zm2 2h2v2h-2v-2zm2-2h2v2h-2v-2zm0 4h2v2h-2v-2zm2-2h2v2h-2v-2z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-ink/15 dark:border-mist/15 text-sm hover:bg-ink/5 dark:hover:bg-mist/5 transition-colors"
          >
            Close
          </button>
          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-lg bg-bridgewater text-white text-sm font-medium hover:bg-bridgewater/90 transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            Print ID Card
          </button>
        </div>
      </div>
    </div>
  );
}
