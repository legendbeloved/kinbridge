"use client";

type ExportActionsProps = {
  onExportCsv?: () => void;
  printLabel?: string;
  csvLabel?: string;
};

export function ExportActions({
  onExportCsv,
  printLabel = "Print",
  csvLabel = "Export CSV",
}: ExportActionsProps) {
  return (
    <div className="flex flex-wrap gap-2 no-print">
      {onExportCsv && (
        <button type="button" className="h-11 px-3 rounded-md border border-ink/20 text-sm" onClick={onExportCsv}>
          {csvLabel}
        </button>
      )}
      <button type="button" className="h-11 px-3 rounded-md border border-ink/20 text-sm" onClick={() => window.print()}>
        {printLabel}
      </button>
    </div>
  );
}
