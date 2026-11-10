
// For Arborescence structure
export interface Arborescence {
  familleList: Famille[];
}

export interface Famille {
  id: number,
  name: string,
  children?: Societe[]
}

export interface FamilleSociete {
  dateActu: any;
  messageActu: string;
  
  societeId: number,
  famille: string,
  societe: string
}

interface Societe {
  id: number,
  name: string
}

// For Societe mapping

export interface SocieteInfos {

  famille:         string,
  name:            string,
  dateActuEdit:    string,
  messageActuEdit: string

}

export interface SocietesParId {
  [id: number]: SocieteInfos;
}
