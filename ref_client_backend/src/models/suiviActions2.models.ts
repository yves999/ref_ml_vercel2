
export interface SuiviActionsInfomation {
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
  // closLe: string;
  // datePriseAction: string;
  // echeanceInitiale: string;
  // echeanceActualisee: string;
  nColibri: string;
  
  // verificationEfficacite: string;
  id: number;
  indicateurId: number;
  [key: string]: any;
}


export interface CreatedSuiviActionsOutput {
  createdSuiviActionsId: number;
}



// Exclusively for the frontend
export interface SuiviActionsOfTable extends SuiviActionsInfomation {
  isInDatabase: boolean;
}


