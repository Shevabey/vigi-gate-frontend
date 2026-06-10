// =============================================================
// components/dashboard/VisitorTable.tsx
// =============================================================
// Responsibility:
//   Active visitor table using TanStack Table v8.
//   Columns: Name, NIK, Destination, Risk Score, Risk Status
//            (with explainability), Check-In, Elapsed, Action.
//   Checkout action triggers callback to parent.
// =============================================================

import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
  createColumnHelper,
  type SortingState,
} from "@tanstack/react-table";
import { useState } from "react";
import { LogOut, ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import type { Visitor } from "../../types";
import RiskBadge from "../shared/RiskBadge";
import { formatCheckIn, getElapsedTime } from "../../utils/riskUtils";

interface VisitorTableProps {
  visitors: Visitor[];
  onCheckout: (id: number) => void;
  checkingOutId?: number | null;
}

const col = createColumnHelper<Visitor>();

export default function VisitorTable({
  visitors,
  onCheckout,
  checkingOutId,
}: VisitorTableProps) {
  const [sorting, setSorting] = useState<SortingState>([]);

  const columns = [
    col.accessor("photoUrl", {
      header: "Photo",
      cell: (info) => {
        const url = info.getValue();
        const name = info.row.original.name;

        return url ? (
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-12 h-12 rounded-xl overflow-hidden border border-surface-border bg-surface-muted"
            title="Open visitor photo">
            <img
              src={url}
              alt={`${name} photo`}
              className="w-full h-full object-cover"
            />
          </a>
        ) : (
          <div className="inline-flex w-12 h-12 rounded-xl border border-surface-border bg-surface-muted items-center justify-center px-2 text-[10px] text-text-muted text-center">
            No photo
          </div>
        );
      },
    }),
    col.accessor("name", {
      header: "Visitor",
      header: "Destination",
      cell: (info) => (
        <span className="text-sm text-text-secondary">{info.getValue()}</span>
      ),
    }),
    col.accessor("riskScore", {
      header: "Score",
      cell: (info) => (
        <span className="font-display text-sm text-text-primary tabular-nums">
          {info.getValue()}
        </span>
      ),
    }),
    col.accessor("riskStatus", {
      header: "Risk",
      cell: (info) => (
        <RiskBadge
          status={info.getValue()}
          checkIn={info.row.original.checkIn}
          visitCount={info.row.original.visitCount}
        />
      ),
    }),
    col.accessor("visitCount", {
      header: "Visits",
      cell: (info) => (
        <span className="font-display text-sm text-text-secondary tabular-nums">
          {info.getValue()}×
        </span>
      ),
    }),
    col.accessor("checkIn", {
      header: "Check-in",
      cell: (info) => (
        <div>
          <p className="text-xs text-text-secondary">
            {formatCheckIn(info.getValue())}
          </p>
          <p className="text-xs text-text-muted">
            {getElapsedTime(info.getValue())} ago
          </p>
        </div>
      ),
    }),
    col.display({
      id: "action",
      header: "Action",
      cell: (info) => {
        const id = info.row.original.id;
        const isLoading = checkingOutId === id;
        return (
          <button
            onClick={() => onCheckout(id)}
            disabled={isLoading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-surface-border
              text-xs font-medium text-text-secondary hover:text-risk-red hover:border-risk-red/30
              hover:bg-risk-redBg transition-all disabled:opacity-50 disabled:cursor-not-allowed">
            <LogOut className="w-3 h-3" />
            {isLoading ? "Processing…" : "Check Out"}
          </button>
        );
      },
    }),
  ];

  const table = useReactTable({
    data: visitors,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div className="overflow-x-auto rounded-xl border border-surface-border">
      <table className="w-full text-left">
        <thead>
          {table.getHeaderGroups().map((hg) => (
            <tr
              key={hg.id}
              className="border-b border-surface-border bg-surface-muted/50">
              {hg.headers.map((header) => (
                <th
                  key={header.id}
                  className="px-4 py-3 text-[10px] font-display tracking-widest text-text-muted uppercase cursor-pointer select-none whitespace-nowrap"
                  onClick={header.column.getToggleSortingHandler()}>
                  <div className="flex items-center gap-1">
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext(),
                    )}
                    {header.column.getCanSort() &&
                      (header.column.getIsSorted() === "asc" ? (
                        <ArrowUp className="w-3 h-3 text-accent" />
                      ) : header.column.getIsSorted() === "desc" ? (
                        <ArrowDown className="w-3 h-3 text-accent" />
                      ) : (
                        <ArrowUpDown className="w-3 h-3 opacity-30" />
                      ))}
                  </div>
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr
              key={row.id}
              className="border-b border-surface-border/50 last:border-0 hover:bg-surface-muted/30 transition-colors">
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="px-4 py-3.5">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
