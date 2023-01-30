
export interface SuiviActionsInfomation {
  flux: string;
  descriptionFlux: string;
  typeEchange: string;
  frequenceEchange: string;
  aPreciser: string;
  sensEchange: string;
  communicationDISI: string;
  // closLe: string;
  // datePriseAction: string;
  // echeanceInitiale: string;
  // echeanceActualisee: string;
  nColibri: string;
  aPreciser2: string;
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


