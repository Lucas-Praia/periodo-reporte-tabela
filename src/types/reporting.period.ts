export interface ReportingPeriod {
  id: string;
  description: string;
  startDate: string;
  endDate: string;
  subProjects?: SubProject[];
}

export interface SubProject {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
}