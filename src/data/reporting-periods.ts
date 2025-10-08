import { ReportingPeriod } from "@/types/reporting.period";


export const reportingPeriodsData: ReportingPeriod[] = [
  {
    id: "period-a",
    description: "Período de Reporte A",
    startDate: "10/02/2025",
    endDate: "22/07/2025",
    subProjects: []
  },
  {
    id: "period-b",
    description: "Período de Reporte B",
    startDate: "10/02/2025",
    endDate: "22/07/2025",
    subProjects: []
  },
  {
    id: "period-c",
    description: "Período de Reporte C",
    startDate: "10/02/2025",
    endDate: "22/07/2025",
    subProjects: [
      {
        id: "sub-c-1",
        name: "Subprojeto Alpha",
        startDate: "10/02/2025",
        endDate: "15/04/2025"
      },
      {
        id: "sub-c-2",
        name: "Subprojeto Beta",
        startDate: "16/04/2025",
        endDate: "22/07/2025"
      }
    ]
  },
  {
    id: "period-e",
    description: "Período de Reporte E",
    startDate: "10/02/2025",
    endDate: "22/07/2025",
    subProjects: [
      {
        id: "sub-e-1",
        name: "Subprojeto Gamma",
        startDate: "10/02/2025",
        endDate: "22/07/2025"
      }
    ]
  },
  {
    id: "period-f",
    description: "Período de Reporte F",
    startDate: "10/02/2025",
    endDate: "22/07/2025",
    subProjects: []
  }
];