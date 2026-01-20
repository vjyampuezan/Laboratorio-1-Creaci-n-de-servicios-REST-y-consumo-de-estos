
export interface LabStep {
  id: number;
  title: string;
  description: string;
  content: string;
  code?: string;
  commands?: string[];
}

export interface ReportData {
  nombre: string;
  nrc: string;
  conclusiones: string[];
  recomendaciones: string[];
}

export enum Section {
  INTRO = 'introduccion',
  STEPS = 'pasos',
  SIMULATOR = 'simulador',
  REPORT = 'reporte'
}
