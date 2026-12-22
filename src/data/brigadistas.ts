export type Graduacao =
  | "Superintendente de Brigada"
  | "Superintendente"
  | "Chefe de Esquadrão"
  | "Capitão Instrutor"
  | "Inspetor ambiental"
  | "Inspetor"
  | "Inspetor N1"
  | "Brigadista N1"
  | "Brigadista"
  | "Monitor ambiental"
  | "Inspetora Administrativa — Secretária"
  | "Administrativo advogado"
  | "Administrativo contador"
  | "Inspetor administrativo";

export type TipoSanguineo =
  | "A+"
  | "A−"
  | "B+"
  | "B−"
  | "AB+"
  | "AB−"
  | "O+"
  | "O−";

export interface Brigadista {
  nome: string;
  matricula: string;
  graduacao: Graduacao;
  tipoSanguineo: TipoSanguineo;
  iniciais: string;
  selos?: string[];
}

export const BRIGADISTAS: Brigadista[] = [
  {
    nome: "Alex Carmo da Assunção",
    matricula: "101111",
    graduacao: "Monitor ambiental",
    tipoSanguineo: "O+",
    iniciais: "AS",
  },
  {
    nome: "Alex Sandro dos Santos Sobral",
    matricula: "101313",
    graduacao: "Inspetor ambiental",
    tipoSanguineo: "O+",
    iniciais: "AS",
  },
  {
    nome: "Alexandre Carmo da Costa",
    matricula: "104343",
    graduacao: "Brigadista",
    tipoSanguineo: "O+",
    iniciais: "AC",
  },
  {
    nome: "Anderson de Assis Barbosa",
    matricula: "103939",
    graduacao: "Brigadista N1",
    tipoSanguineo: "A−",
    iniciais: "AB",
  },
  {
    nome: "Anderson Luis de Souza Maia",
    matricula: "104646",
    graduacao: "Brigadista N1",
    tipoSanguineo: "A+",
    iniciais: "AM",
  },
  {
    nome: "Antônio Carlos Freitas Pinto",
    matricula: "100303",
    graduacao: "Inspetor N1",
    tipoSanguineo: "A+",
    iniciais: "AP",
  },
  {
    nome: "Carlos Eduardo Campos de Lima",
    matricula: "101010",
    graduacao: "Inspetor ambiental",
    tipoSanguineo: "A+",
    iniciais: "CL",
  },
  {
    nome: "Cristiane Andressa Bonifácio Schiavo da Fonseca",
    matricula: "103030",
    graduacao: "Brigadista",
    tipoSanguineo: "O+",
    iniciais: "CF",
  },
  {
    nome: "Danielle Santos do Carmo",
    matricula: "102525",
    graduacao: "Brigadista N1",
    tipoSanguineo: "A+",
    iniciais: "DC",
  },
  {
    nome: "Diego Douglas Monsores Andrade",
    matricula: "104747",
    graduacao: "Inspetor administrativo",
    tipoSanguineo: "A+",
    iniciais: "DA",
  },
  {
    nome: "Fabio Lima da Silva",
    matricula: "100909",
    graduacao: "Brigadista N1",
    tipoSanguineo: "B+",
    iniciais: "FS",
  },
  {
    nome: "Fábio da Silva de Souza",
    matricula: "104949",
    graduacao: "Inspetor N1",
    tipoSanguineo: "O+",
    iniciais: "FS",
  },
  {
    nome: "Flora",
    matricula: "104545",
    graduacao: "Inspetora Administrativa — Secretária",
    tipoSanguineo: "A−",
    iniciais: "F",
  },
  {
    nome: "Jorge Luiz Mariano Batista",
    matricula: "104040",
    graduacao: "Monitor ambiental",
    tipoSanguineo: "A−",
    iniciais: "JB",
  },
  {
    nome: "Julio Cesar Ferreira da Silva",
    matricula: "104141",
    graduacao: "Administrativo advogado",
    tipoSanguineo: "O+",
    iniciais: "JS",
  },
  {
    nome: "Kleber Vieira Maia",
    matricula: "104848",
    graduacao: "Capitão Instrutor",
    tipoSanguineo: "AB−",
    iniciais: "KM",
  },
  {
    nome: "Leandro Velloso dos Santos",
    matricula: "100101",
    graduacao: "Superintendente de Brigada",
    tipoSanguineo: "O+",
    iniciais: "LS",
    selos: ["FAO", "ONU"],
  },
  {
    nome: "Leomar Silva do Nascimento",
    matricula: "100707",
    graduacao: "Monitor ambiental",
    tipoSanguineo: "O+",
    iniciais: "LN",
  },
  {
    nome: "Leonardo da Silva Bonifacio",
    matricula: "101515",
    graduacao: "Inspetor ambiental",
    tipoSanguineo: "A+",
    iniciais: "LB",
  },
  {
    nome: "Luiz Ernesto Ferraz de Barros Junior",
    matricula: "102828",
    graduacao: "Brigadista N1",
    tipoSanguineo: "A−",
    iniciais: "LB",
  },
  {
    nome: "Marco Antônio Gonçalves da Silva",
    matricula: "101616",
    graduacao: "Inspetor",
    tipoSanguineo: "O+",
    iniciais: "MS",
  },
  {
    nome: "Mauro Angelo Torres dos Santos",
    matricula: "100202",
    graduacao: "Superintendente",
    tipoSanguineo: "O+",
    iniciais: "MS",
  },
  {
    nome: "Paulo José Assumpção",
    matricula: "104242",
    graduacao: "Administrativo contador",
    tipoSanguineo: "O+",
    iniciais: "PA",
  },
  {
    nome: "Rafael Ferreira Vargas de Souza",
    matricula: "103232",
    graduacao: "Brigadista N1",
    tipoSanguineo: "O+",
    iniciais: "RS",
  },
  {
    nome: "Rafael Frazão",
    matricula: "102222",
    graduacao: "Chefe de Esquadrão",
    tipoSanguineo: "A+",
    iniciais: "RF",
  },
  {
    nome: "Valnei de Azevedo Misael",
    matricula: "103838",
    graduacao: "Brigadista",
    tipoSanguineo: "A+",
    iniciais: "VM",
  },
  {
    nome: "Valter Itamar Ribeiro",
    matricula: "103131",
    graduacao: "Brigadista",
    tipoSanguineo: "B+",
    iniciais: "VR",
  },
  {
    nome: "Vander Gama de Souza",
    matricula: "104444",
    graduacao: "Inspetor N1",
    tipoSanguineo: "A+",
    iniciais: "VS",
  },
];

export const GRADUACOES: Graduacao[] = [
  "Superintendente de Brigada",
  "Superintendente",
  "Chefe de Esquadrão",
  "Capitão Instrutor",
  "Inspetor ambiental",
  "Inspetor",
  "Inspetor N1",
  "Brigadista N1",
  "Brigadista",
  "Monitor ambiental",
  "Inspetora Administrativa — Secretária",
  "Administrativo advogado",
  "Administrativo contador",
  "Inspetor administrativo",
];

export function getTotalBrigadistas(): number {
  return BRIGADISTAS.length;
}

export function getTotalGraduacoes(): number {
  return new Set(BRIGADISTAS.map((brigadista) => brigadista.graduacao)).size;
}

export function getTotalTiposSanguineos(): number {
  return new Set(BRIGADISTAS.map((brigadista) => brigadista.tipoSanguineo))
    .size;
}
