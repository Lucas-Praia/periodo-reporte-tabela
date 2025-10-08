"use client";

import { useState } from "react";
import { ChevronRight, ChevronDown, Pencil, Trash2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { reportingPeriodsData } from "@/data/reporting-periods";
import { ReportingPeriod } from "@/types/reporting.period";

export function ReportingPeriodsTable() {
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
  const [periods, setPeriods] = useState<ReportingPeriod[]>(reportingPeriodsData);

  const toggleRow = (periodId: string) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(periodId)) {
      newExpanded.delete(periodId);
    } else {
      newExpanded.add(periodId);
    }
    setExpandedRows(newExpanded);
  };

  const handleDelete = (periodId: string) => {
    setPeriods(periods.filter(p => p.id !== periodId));
  };

  const handleEdit = (periodId: string) => {
    console.log("Edit period:", periodId);
  };

  const handleDeleteSubProject = (periodId: string, subProjectId: string) => {
    setPeriods(periods.map((period: any) => {
      if (period.id === periodId && period.subProjects) {
        return {
          ...period,
          subProjects: period.subProjects.filter((sub: any) => sub.id !== subProjectId)
        };
      }
      return period;
    }));
  };

  const handleEditSubProject = (periodId: string, subProjectId: string) => {
    console.log("Edit subproject:", periodId, subProjectId);
  };

  const hasSubProjects = (period: ReportingPeriod) => {
    return period.subProjects && period.subProjects.length > 0;
  };

  return (
    <div className="w-full border rounded-lg overflow-hidden bg-white">
      <Table>
        <TableHeader>
          <TableRow className="bg-gray-50">
            <TableHead className="w-[40%] text-sm font-normal">Descrição do Período</TableHead>
            <TableHead className="w-[25%] text-sm font-normal">Início do Período</TableHead>
            <TableHead className="w-[25%] text-sm font-normal">Fim do Período</TableHead>
            <TableHead className="w-[10%] text-center text-sm font-normal">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {periods.map((period) => (
            <>
              {/* Main Row */}
              <TableRow key={period.id} className="hover:bg-gray-50">
                <TableCell>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleRow(period.id)}
                      className="p-0 hover:bg-transparent focus:outline-none"
                      aria-label={expandedRows.has(period.id) ? "Colapsar" : "Expandir"}
                    >
                      {expandedRows.has(period.id) ? (
                        <ChevronDown className="w-5 h-5 text-gray-600" />
                      ) : (
                        <ChevronRight className="w-5 h-5 text-gray-600" />
                      )}
                    </button>
                    <span className="text-cyan-600 font-normal text-sm">
                      {period.description}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-gray-700 text-sm">
                  {period.startDate}
                </TableCell>
                <TableCell className="text-gray-700 text-sm">
                  {period.endDate}
                </TableCell>
                <TableCell>
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => handleEdit(period.id)}
                      className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                      aria-label="Editar"
                      title="Editar"
                    >
                      <Pencil className="w-4 h-4 text-gray-600" />
                    </button>
                    <button
                      onClick={() => handleDelete(period.id)}
                      className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                      aria-label="Excluir"
                      title="Excluir"
                    >
                      <Trash2 className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </TableCell>
              </TableRow>

              {/* No Subprojects Message */}
              {!hasSubProjects(period) && expandedRows.has(period.id) && (
                <TableRow className="bg-gray-50">
                  <TableCell colSpan={4} className="text-center py-3">
                    <span className="text-sm text-gray-500">
                      Não há subprojetos cadastrados
                    </span>
                  </TableCell>
                </TableRow>
              )}

              {/* Subprojects Rows */}
              {hasSubProjects(period) && expandedRows.has(period.id) && (
                <>
                  {period.subProjects!.map((subProject: any) => (
                    <TableRow key={subProject.id} className="bg-blue-50">
                      <TableCell className="pl-12">
                        <span className="text-gray-700 text-sm">
                          {subProject.name}
                        </span>
                      </TableCell>
                      <TableCell className="text-gray-700 text-sm">
                        {subProject.startDate}
                      </TableCell>
                      <TableCell className="text-gray-700 text-sm">
                        {subProject.endDate}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => handleEditSubProject(period.id, subProject.id)}
                            className="p-1.5 hover:bg-blue-100 rounded transition-colors"
                            aria-label="Editar subprojeto"
                            title="Editar"
                          >
                            <Pencil className="w-4 h-4 text-gray-600" />
                          </button>
                          <button
                            onClick={() => handleDeleteSubProject(period.id, subProject.id)}
                            className="p-1.5 hover:bg-blue-100 rounded transition-colors"
                            aria-label="Excluir subprojeto"
                            title="Excluir"
                          >
                            <Trash2 className="w-4 h-4 text-gray-600" />
                          </button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}

                </>
              )}
            </>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}