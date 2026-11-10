
export interface SyntheseServicesInfomation {
  flux: string;
  descriptionFlux: string;
  typeEchange: string;
  aPreciser2: string;
  frequenceEchange: string;
  aPreciser: string;
  sensEchange: string;
  circuitIncident: string;
  aPreciser3: string;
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


