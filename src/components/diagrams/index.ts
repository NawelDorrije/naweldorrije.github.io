import { CreatechDiagram, JenkinsDiagram, KomutelDiagram, RifDiagram, TunisiaHubDiagram } from './Diagrams';

export const diagrams = {
  rif: RifDiagram,
  tunisiahub: TunisiaHubDiagram,
  jenkins: JenkinsDiagram,
  createch: CreatechDiagram,
  komutel: KomutelDiagram,
} as const;
