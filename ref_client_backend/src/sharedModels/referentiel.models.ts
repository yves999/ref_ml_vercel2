export interface Arborescence {
  familleList: Famille[];
}

export interface Famille {
  name: string,
  children?: Societe[]
}

export interface FamilleSociete {
  famille: string,
  societe: string
}

interface Societe {
  name: string
}

