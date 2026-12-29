import { CreatechDiagram, JenkinsDiagram, RifDiagram, TunisiaHubDiagram } from './Diagrams';

export const diagrams = {
  rif: RifDiagram,
  tunisiahub: TunisiaHubDiagram,
  jenkins: JenkinsDiagram,
  createch: CreatechDiagram,
} as const;
