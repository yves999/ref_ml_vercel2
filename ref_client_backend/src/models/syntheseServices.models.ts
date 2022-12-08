
export interface SyntheseServicesInfomation {
  flux: string;
  descriptionFlux: string;
  typeEchange: string;
  frequenceEchange: string;
  aPreciser: string;
  sensEchange: string;
  communicationDISI: string;
  nColibri: string;
  id: number;
  indicateurId: number;
  [key: string]: any;
}


export interface CreatedSyntheseServicesOutput {
  createdSyntheseServicesId: number;
}


// Exclusively for the frontend
export interface SyntheseServicesOfTable extends SyntheseServicesInfomation {
  isInDatabase: boolean;
}


